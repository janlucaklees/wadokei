#!/usr/bin/env bash
# Prepares this checkout: its .env, with the checkout's name in BRANCH_NAME.
# Safe to run again. Called by `mise run worktree:init`.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

main=$(git worktree list --porcelain | awk '/^worktree /{print substr($0, 10); exit}')

# Compose names its containers after the folder: a second clone in a folder of
# the same name would take over the first one's containers.
project=$(basename "$PWD" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9_-]//g; s/^[_-]+//')
owner=$(docker ps -a --filter "label=com.docker.compose.project=$project" --format '{{.Label "com.docker.compose.project.working_dir"}}' | grep -vxF "$PWD" | head -1 || true)
if [ -n "$owner" ]; then
	echo "error: $owner already runs under the name '$project'. Rename this folder." >&2
	exit 1
fi

# The main checkout starts from the example; a worktree takes the main
# checkout's settings and stops when there are none.
if [ ! -f .env ]; then
	if [ "$main" = "$PWD" ]; then
		cp .example.env .env
		echo "Created .env from .example.env"
	elif [ -f "$main/.env" ]; then
		cp "$main/.env" .env
		sed -i '/^BRANCH_NAME_OVERRIDE=/d' .env
		echo "Copied .env from the main checkout"
	else
		echo "error: $main/.env is missing. Run 'mise run init' in the main checkout first." >&2
		exit 1
	fi
fi

# Two clones on the same branch would share an address: BRANCH_NAME_OVERRIDE
# tells them apart. It is kept in .env, so that a later run does not lose it.
if [ -n "${BRANCH_NAME_OVERRIDE:-}" ]; then
	sed -i '/^BRANCH_NAME_OVERRIDE=/d' .env
	printf 'BRANCH_NAME_OVERRIDE=%s\n' "$BRANCH_NAME_OVERRIDE" >>.env
fi
name=$(sed -n 's/^BRANCH_NAME_OVERRIDE=//p' .env)

# Otherwise the branch without its prefix. A detached checkout (CI) keeps the
# name it has.
[ -n "$name" ] || name=$(git branch --show-current)
[ -n "$name" ] || exit 0
slug=$(printf '%s' "${name##*/}" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+//; s/-+$//' | cut -c1-40)
sed -i "s/^BRANCH_NAME=.*/BRANCH_NAME=${slug}/" .env
echo "BRANCH_NAME=${slug}"
