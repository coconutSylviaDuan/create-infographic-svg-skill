#!/usr/bin/env sh
set -eu

agent="${1:-}"
scope="${2:-user}"
project_path="${3:-$(pwd)}"
skill_name="create-infographic-svg"
script_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
skill_dir=$(dirname "$script_dir")

case "$agent" in
  codex|claude|cursor|qoder) ;;
  *) echo "usage: install.sh <codex|claude|cursor|qoder> [user|project] [project-path]" >&2; exit 2 ;;
esac

if [ "$scope" = "user" ]; then
  case "$agent" in
    codex) base="$HOME/.codex/skills" ;;
    claude) base="$HOME/.claude/skills" ;;
    cursor) base="$HOME/.cursor/skills" ;;
    qoder) base="$HOME/.qoder/skills" ;;
  esac
elif [ "$scope" = "project" ]; then
  case "$agent" in
    codex) base="$project_path/.agents/skills" ;;
    claude) base="$project_path/.claude/skills" ;;
    cursor) base="$project_path/.cursor/skills" ;;
    qoder) base="$project_path/.qoder/skills" ;;
  esac
else
  echo "scope must be user or project" >&2
  exit 2
fi

destination="$base/$skill_name"
mkdir -p "$destination"
cp -R "$skill_dir"/. "$destination"/
printf '%s\n' "$destination"
