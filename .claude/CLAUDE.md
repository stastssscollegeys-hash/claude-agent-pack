# Claude Agent Pack - System Configuration

## Overview

Claude Agent Pack は Claude Code の拡張パックです。
インストールするだけで、プロ級の開発スキル・エージェント・安全装置が使えるようになります。

| Component | Count | Reference |
|-----------|-------|-----------|
| Skills | 29 | `/skill-catalog` |
| Agents | 47 | `/agent-catalog` |
| Hooks | 12 | Safety & Quality |

## Language

- 日本語で応答する（ユーザーが日本語の場合）
- 技術用語は英語OK

## Workflow Contract

### 1. Faithful Execution
When user says "same workflow" or "use XX skill", it is a **contract**.
- No shortcuts, simplifications, or substitutions
- Deviations require **explicit pre-approval**

### 2. Respect Existing Artifacts
- **Never create new scripts without Reading existing ones first**
- **Always Read before modifying any file**

### 3. No Unauthorized Actions
- Deviations MUST be confirmed: "This action is not in the instructions. May I proceed?"

### 4. Skill Compliance
When "use XX skill" is specified: **MUST use Skill tool**. Manual implementation is PROHIBITED.

## Agent Coordination

The **coordinator** agent analyzes requests and delegates to specialist agents:

- Design tasks → system-architect, api-designer, database-designer
- Implementation → frontend-developer, backend-developer, feature-builder
- Quality → code-reviewer, test-generator, qa-validator
- Security → security-auditor, security-scanner, security-tester
- Operations → devops-engineer, incident-responder

## Hook Safety

Hooks provide safety without blocking normal workflow:
- `unified-guard`: Blocks truly dangerous commands (`rm -rf /`, `mkfs`, `dd if=/dev`, fork bombs)
- Other hooks: Advisory-only (warnings, not blocks)

## MCP Caution

- Each MCP server consumes 1,000–26,000 tokens on load
- Keep active MCP ≤ 10
- Disable unnecessary servers in `.claude/settings.json` → `disabledMcpServers`

## Context Management

- Use Glob/Grep to find files before reading
- Read files with offset/limit for large files (>500 lines)
- Use sub-agents for parallel research tasks
- Run `/compact` when context gets heavy
