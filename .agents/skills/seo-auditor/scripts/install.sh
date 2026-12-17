#!/bin/sh
set -eu

usage() {
  printf 'Usage: %s [--scope project|user] [--dry-run]\n' "$0"
}

scope="project"
dry_run="false"
while [ "$#" -gt 0 ]; do
  case "$1" in
    --scope)
      [ "$#" -ge 2 ] || { usage >&2; exit 2; }
      scope="$2"
      shift 2
      ;;
    --dry-run)
      dry_run="true"
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      usage >&2
      exit 2
      ;;
  esac
done

case "$scope" in
  project|user) ;;
  *) usage >&2; exit 2 ;;
esac

script_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd -P)
skill_dir=$(CDPATH= cd -- "$script_dir/.." && pwd -P)
skill_name=$(basename -- "$skill_dir")
[ "$skill_name" = "seo-auditor" ] || {
  printf 'Run this installer from the canonical seo-auditor skill directory.\n' >&2
  exit 1
}

if [ "$scope" = "project" ]; then
  project_root=$(git -C "$skill_dir" rev-parse --show-toplevel 2>/dev/null || true)
  [ -n "$project_root" ] || { printf 'Project scope requires a Git checkout.\n' >&2; exit 1; }
  canonical="$project_root/.agents/skills/seo-auditor"
  [ "$(CDPATH= cd -- "$canonical" 2>/dev/null && pwd -P || true)" = "$skill_dir" ] || {
    printf 'Canonical skill directory not found at %s.\n' "$canonical" >&2
    exit 1
  }
  targets="$project_root/.claude/skills/seo-auditor"
else
  canonical="$skill_dir"
  agents_target="${HOME:?HOME is not set}/.agents/skills/seo-auditor"
  claude_target="${HOME:?HOME is not set}/.claude/skills/seo-auditor"
  targets="$agents_target
$claude_target"
fi

ensure_link() {
  link_path=$1
  link_parent=$(dirname -- "$link_path")
  if [ -e "$link_path" ] || [ -L "$link_path" ]; then
    resolved=$(CDPATH= cd -- "$link_path" 2>/dev/null && pwd -P || true)
    if [ "$resolved" = "$skill_dir" ]; then
      printf 'Already linked: %s\n' "$link_path"
      return
    fi
    printf 'Refusing to overwrite existing destination: %s\n' "$link_path" >&2
    return 1
  fi
  if [ "$dry_run" = "true" ]; then
    printf 'Would link %s -> %s\n' "$link_path" "$skill_dir"
    return
  fi
  mkdir -p "$link_parent"
  ln -s "$skill_dir" "$link_path"
  printf 'Linked %s -> %s\n' "$link_path" "$skill_dir"
}

printf '%s\n' "$targets" | while IFS= read -r target; do
  [ -n "$target" ] || continue
  ensure_link "$target"
done

printf 'Codex and OpenCode use the canonical .agents/skills path directly.\n'
