#!/usr/bin/env bash
# Lints all files git knows with the tools that only read them. Call it from
# the root, inside the Nix shell: nix develop -c scripts/lint.sh
# ESLint runs code, so mise.toml runs it on its own (isolated.sh).
set -euo pipefail

failed=0

# lint <command…> -- <patterns…>: runs the command on the files that match
lint() {
	local command=() files=() file
	while [[ $1 != -- ]]; do
		command+=("$1")
		shift
	done
	shift
	while IFS= read -r -d '' file; do
		[[ -f $file && ! -L $file ]] && files+=("$file")
	done < <(git ls-files -z -- "$@")
	((${#files[@]})) || return 0
	"${command[@]}" "${files[@]}" || failed=1
}

# Shell scripts are also found by their first line.
mapfile -t scripts < <(git grep -lIE '^#!.*[/ ](ba)?sh( |$)' -- ':!*.*' || true)
lint shellcheck -- '*.sh' "${scripts[@]}"

lint yamllint --strict -d '{rules: {anchors: enable, key-duplicates: enable, octal-values: enable, truthy: {check-keys: false}}}' \
	-- '*.yml' '*.yaml'

lint markdownlint-cli2 --no-globs -- '*.md'
lint lychee --offline --include-fragments --fallback-extensions md --no-progress --quiet -- '*.md'

lint actionlint -- '.github/workflows/*.yml' '.github/workflows/*.yaml'
lint zizmor --offline --quiet --min-severity medium -- '.github/workflows/*.yml' '.github/workflows/*.yaml'

lint hadolint --failure-threshold warning --ignore DL3008 --ignore DL3018 -- '*Dockerfile' '*Dockerfile.*' '*Containerfile'

lint deadnix --fail --no-lambda-pattern-names -- '*.nix'

exit "$failed"
