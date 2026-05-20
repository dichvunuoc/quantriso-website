#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
SOURCE_REF="${SOURCE_REF:-master}"
TARGET_BRANCH="${TARGET_BRANCH:-master-rebuilt}"
BACKUP_BRANCH="${BACKUP_BRANCH:-backup/pre-rebuild-$(date +%Y%m%d)}"
MANIFEST="${ROOT}/scripts/rebuild-commits.tsv"
DOCS_BACKUP="${TMPDIR:-/tmp}/quantriso-rebuild-docs-$$"
EXTRA_BACKUP="${TMPDIR:-/tmp}/quantriso-rebuild-extra-$$"
MANIFEST_BACKUP="${TMPDIR:-/tmp}/quantriso-rebuild-manifest-$$.tsv"
if [[ ! -f "$MANIFEST" ]]; then echo "Missing manifest: $MANIFEST" >&2; exit 1; fi
cp "$MANIFEST" "$MANIFEST_BACKUP"
if ! git rev-parse --verify "$SOURCE_REF" >/dev/null 2>&1; then echo "Source ref not found: $SOURCE_REF" >&2; exit 1; fi
if git show-ref --verify --quiet "refs/heads/$TARGET_BRANCH"; then echo "Branch $TARGET_BRANCH already exists." >&2; exit 1; fi
if [[ -d docs ]]; then rm -rf "$DOCS_BACKUP"; cp -a docs "$DOCS_BACKUP"; fi
mkdir -p "$EXTRA_BACKUP"
[[ -d scripts ]] && cp -a scripts "$EXTRA_BACKUP/"
if git show-ref --verify --quiet "refs/heads/$BACKUP_BRANCH"; then echo "Backup $BACKUP_BRANCH exists"; else git branch "$BACKUP_BRANCH" "$SOURCE_REF"; fi
echo "Creating orphan $TARGET_BRANCH from $SOURCE_REF"
git checkout --orphan "$TARGET_BRANCH"
git reset --mixed >/dev/null 2>&1 || true
find "$ROOT" -mindepth 1 -maxdepth 1 ! -name '.git' -exec rm -rf {} +
commit_with_date(){ export GIT_AUTHOR_DATE="$1" GIT_COMMITTER_DATE="$1"; git commit -m "$2"; }
CURRENT_FILES=()
flush_commit(){
  local idx="$1" date="$2" message="$3"
  [[ ${#CURRENT_FILES[@]} -eq 0 ]] && return 0
  echo "==> Commit #$idx: $message (${#CURRENT_FILES[@]} paths)"
  if [[ "$idx" == "19" ]]; then
    mkdir -p docs scripts
    [[ -d "$DOCS_BACKUP" ]] && cp -a "$DOCS_BACKUP/." docs/
    [[ -d "$EXTRA_BACKUP/scripts" ]] && cp -a "$EXTRA_BACKUP/scripts/." scripts/
  fi
  checkout_paths=()
  for path in "${CURRENT_FILES[@]}"; do
    git cat-file -e "$SOURCE_REF:$path" 2>/dev/null && checkout_paths+=("$path")
  done
  [[ ${#checkout_paths[@]} -gt 0 ]] && git checkout "$SOURCE_REF" -- "${checkout_paths[@]}"
  add_paths=()
  for path in "${CURRENT_FILES[@]}"; do [[ -e "$path" ]] && add_paths+=("$path"); done
  [[ ${#add_paths[@]} -eq 0 ]] && { CURRENT_FILES=(); return 0; }
  git add -- "${add_paths[@]}"
  commit_with_date "$date" "$message"
  CURRENT_FILES=()
}
last_idx="" last_date="" last_msg=""
while IFS=$'\t' read -r kind a b c; do
  if [[ "$kind" == "COMMIT" ]]; then
    [[ -n "$last_idx" ]] && flush_commit "$last_idx" "$last_date" "$last_msg"
    last_idx="$a"; last_date="$b"; last_msg="$c"
  elif [[ "$kind" == "FILE" ]]; then CURRENT_FILES+=("$b"); fi
done < "$MANIFEST_BACKUP"
[[ -n "$last_idx" ]] && flush_commit "$last_idx" "$last_date" "$last_msg"
rm -f "$MANIFEST_BACKUP"; rm -rf "$DOCS_BACKUP" "$EXTRA_BACKUP"
missing=0
while IFS= read -r f; do
  [[ -z "$f" ]] && continue
  git cat-file -e "HEAD:$f" 2>/dev/null || { echo "Missing in rebuild: $f" >&2; missing=$((missing+1)); }
done < <(git ls-tree -r --name-only "$SOURCE_REF")
[[ $missing -eq 0 ]] || { echo "Rebuild incomplete ($missing)" >&2; exit 1; }
echo "==> Done. Branch: $TARGET_BRANCH"
