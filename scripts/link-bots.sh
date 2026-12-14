#!/usr/bin/env bash
# Links each bot's SOUL.md, deny settings and role skills from this repo into its Orca home (~/.orca/bots/<name>).
# Run from a checkout of design-master that stays on `dev` (default: ~/dev/design-master). Bots must exist in Orca first.
set -euo pipefail
REPO="${1:-$HOME/dev/design-master}"
BOTS="${ORCA_BOTS_DIR:-$HOME/.orca/bots}"
skills_for() {
  case "$1" in
    librarian) echo "dm-library-collect dm-style-proposal dm-rule-batch" ;;
    designer) echo "dm-design-block" ;;
    implementer) echo "dm-port-prototype" ;;
    critic) echo "dm-critic-review" ;;
  esac
}
for name in librarian designer implementer critic; do
  home="$BOTS/$name"
  if [ ! -d "$home" ]; then echo "skip $name: no bot at $home (create it in Orca first)"; continue; fi
  [ -f "$home/SOUL.md" ] && [ ! -L "$home/SOUL.md" ] && mv "$home/SOUL.md" "$home/SOUL.md.orig"
  ln -sfn "$REPO/bots/$name/SOUL.md" "$home/SOUL.md"
  mkdir -p "$home/.claude"
  ln -sfn "$REPO/bots/$name/.claude/settings.json" "$home/.claude/settings.json"
  mkdir -p "$home/skills"
  for s in $(skills_for "$name"); do ln -sfn "$REPO/skills/$s" "$home/skills/$s"; done
  # Antigravity ignores .claude/settings.json; the critic's guard is registered in ~/.gemini/config/hooks.json.
  [ -f "$REPO/bots/$name/agy-guard.py" ] && ln -sfn "$REPO/bots/$name/agy-guard.py" "$home/agy-guard.py"
  echo "linked $name: SOUL.md, .claude/settings.json, skills: $(skills_for "$name")"
done
