#!/bin/bash
set -euo pipefail

# ============================================================
# Claude Agent Pack - Updater
# ============================================================

REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"

echo "Updating Claude Agent Pack..."

# Re-run install to update symlinks
bash "$REPO_DIR/scripts/install.sh"

echo "Update complete."
