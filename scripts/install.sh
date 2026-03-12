#!/bin/bash
set -euo pipefail

# ============================================================
# Claude Agent Pack - Installer
# ============================================================

VERSION="1.0.0"
REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"
CLAUDE_DIR="$HOME/.claude"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo ""
echo -e "${BLUE}╔══════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   Claude Agent Pack v${VERSION} Installer    ║${NC}"
echo -e "${BLUE}╚══════════════════════════════════════════╝${NC}"
echo ""

# ── Step 1: Prerequisites ──
echo -e "${BLUE}[1/7]${NC} Checking prerequisites..."

if ! command -v node &>/dev/null; then
  echo -e "${RED}  ✗ Node.js not found. Please install Node.js 18+${NC}"
  exit 1
fi

NODE_VERSION=$(node -v | sed 's/v//' | cut -d. -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
  echo -e "${RED}  ✗ Node.js 18+ required (found v$(node -v))${NC}"
  exit 1
fi
echo -e "${GREEN}  ✓ Node.js $(node -v)${NC}"

if ! command -v claude &>/dev/null; then
  echo -e "${YELLOW}  ⚠ Claude Code CLI not found. Install from: https://claude.ai/code${NC}"
else
  echo -e "${GREEN}  ✓ Claude Code CLI found${NC}"
fi

# ── Step 2: Create directories ──
echo -e "${BLUE}[2/7]${NC} Creating directories..."

mkdir -p "$CLAUDE_DIR/skills"
mkdir -p "$CLAUDE_DIR/agents"
mkdir -p "$REPO_DIR/.claude/temp"

echo -e "${GREEN}  ✓ Directories ready${NC}"

# ── Step 3: Install Skills (symlinks) ──
echo -e "${BLUE}[3/7]${NC} Installing skills..."

SKILL_INSTALLED=0
SKILL_UPDATED=0
SKILL_SKIPPED=0

for skill_dir in "$REPO_DIR/.claude/skills"/*/; do
  [ ! -d "$skill_dir" ] && continue

  skill_name=$(basename "$skill_dir")

  # Skip non-skill directories
  [[ "$skill_name" == "_archived" ]] && continue
  [[ "$skill_name" == "data" ]] && continue
  [[ ! -f "$skill_dir/SKILL.md" ]] && continue

  target="$CLAUDE_DIR/skills/$skill_name"

  if [ -L "$target" ]; then
    current=$(readlink "$target" 2>/dev/null || echo "")
    if [ "$current" = "$skill_dir" ] || [ "$current" = "${skill_dir%/}" ]; then
      SKILL_SKIPPED=$((SKILL_SKIPPED + 1))
      continue
    fi
    rm "$target"
    SKILL_UPDATED=$((SKILL_UPDATED + 1))
  elif [ -d "$target" ]; then
    rm -rf "$target"
    SKILL_UPDATED=$((SKILL_UPDATED + 1))
  else
    SKILL_INSTALLED=$((SKILL_INSTALLED + 1))
  fi

  ln -sf "$skill_dir" "$target"
done

echo -e "${GREEN}  ✓ Skills: ${SKILL_INSTALLED} installed, ${SKILL_UPDATED} updated, ${SKILL_SKIPPED} unchanged${NC}"

# ── Step 4: Install Agents (symlinks) ──
echo -e "${BLUE}[4/7]${NC} Installing agents..."

AGENT_INSTALLED=0
AGENT_UPDATED=0
AGENT_SKIPPED=0

for agent_file in "$REPO_DIR/.claude/agents"/*.md; do
  [ ! -f "$agent_file" ] && continue

  agent_name=$(basename "$agent_file")
  [[ "$agent_name" == "CLAUDE.md" ]] && continue

  target="$CLAUDE_DIR/agents/$agent_name"

  if [ -L "$target" ]; then
    current=$(readlink "$target" 2>/dev/null || echo "")
    if [ "$current" = "$agent_file" ]; then
      AGENT_SKIPPED=$((AGENT_SKIPPED + 1))
      continue
    fi
    rm "$target"
    AGENT_UPDATED=$((AGENT_UPDATED + 1))
  elif [ -f "$target" ]; then
    rm "$target"
    AGENT_UPDATED=$((AGENT_UPDATED + 1))
  else
    AGENT_INSTALLED=$((AGENT_INSTALLED + 1))
  fi

  ln -sf "$agent_file" "$target"
done

echo -e "${GREEN}  ✓ Agents: ${AGENT_INSTALLED} installed, ${AGENT_UPDATED} updated, ${AGENT_SKIPPED} unchanged${NC}"

# ── Step 5: Hooks Setup ──
echo -e "${BLUE}[5/7]${NC} Setting up hooks..."

chmod +x "$REPO_DIR/.claude/hooks"/*.js 2>/dev/null || true
chmod +x "$REPO_DIR/.claude/hooks"/*.sh 2>/dev/null || true

echo -e "${GREEN}  ✓ Hooks configured${NC}"

# ── Step 6: MCP Configuration ──
echo -e "${BLUE}[6/7]${NC} Checking MCP configuration..."

if [ -f "$REPO_DIR/.mcp.json" ]; then
  echo -e "${GREEN}  ✓ .mcp.json found${NC}"
elif [ -f "$REPO_DIR/.mcp.json.example" ]; then
  cp "$REPO_DIR/.mcp.json.example" "$REPO_DIR/.mcp.json"
  echo -e "${GREEN}  ✓ .mcp.json created from example${NC}"
else
  echo -e "${YELLOW}  ⚠ No .mcp.json found (MCPs will not be available)${NC}"
fi

# ── Step 7: Verification ──
echo -e "${BLUE}[7/7]${NC} Verifying installation..."

SKILL_COUNT=$(find "$REPO_DIR/.claude/skills" -name "SKILL.md" -maxdepth 2 2>/dev/null | wc -l | tr -d ' ')
AGENT_COUNT=$(find "$REPO_DIR/.claude/agents" -name "*.md" ! -name "CLAUDE.md" -maxdepth 1 2>/dev/null | wc -l | tr -d ' ')
HOOK_COUNT=$(find "$REPO_DIR/.claude/hooks" -name "*.js" -maxdepth 1 2>/dev/null | wc -l | tr -d ' ')

echo ""
echo -e "${GREEN}╔══════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║   Installation Complete!                 ║${NC}"
echo -e "${GREEN}╚══════════════════════════════════════════╝${NC}"
echo ""
echo -e "  Skills available:  ${GREEN}${SKILL_COUNT}${NC}"
echo -e "  Agents available:  ${GREEN}${AGENT_COUNT}${NC}"
echo -e "  Hooks available:   ${GREEN}${HOOK_COUNT}${NC}"
echo ""
echo -e "${BLUE}Next steps:${NC}"
echo "  1. Open Claude Code in any project"
echo "  2. Start talking in Japanese or English"
echo "  3. Try: /sdd-full my-app  (to generate requirements & design)"
echo ""
echo -e "${BLUE}Diagnose:${NC}"
echo "  npm run diagnose"
echo ""
