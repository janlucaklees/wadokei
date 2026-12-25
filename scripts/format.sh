#!/usr/bin/env bash
# Formats each file with the formatter of its language. Call it from the root,
# inside the Nix shell:
#   nix develop -c scripts/format.sh <files>    formats exactly these files
#   nix develop -c scripts/format.sh --check    checks all files, changes nothing
#   git ls-files -z | xargs -0 nix develop -c scripts/format.sh    formats all
# Prettier is the project's own (node_modules), because it needs
# prettier-plugin-svelte from the packages; so it runs isolated.
set -euo pipefail

if (($# == 0)); then
	echo "usage: format.sh <files> | --check" >&2
	exit 2
fi

check=false
if [[ ${1:-} == --check ]]; then
	check=true
	mapfile -d '' -t files < <(git ls-files -z)
else
	files=("$@")
fi

shell=() nix=() other=()
for file in "${files[@]}"; do
	[[ -f $file && ! -L $file ]] || continue
	case $file in
	*.sh) shell+=("$file") ;;
	*.nix) nix+=("$file") ;;
	*)
		line=
		IFS= read -r line 2>/dev/null <"$file" || true
		if [[ $line =~ ^#!.*[/\ ](ba)?sh($|\ ) ]]; then shell+=("$file"); else other+=("$file"); fi
		;;
	esac
done

failed=0
run() { "$@" || failed=1; }
# shellcheck disable=SC2329 # called through run() below
prettier() { scripts/isolated.sh node_modules/.bin/prettier --ignore-unknown --log-level warn "$@"; }

if $check; then
	((${#shell[@]})) && run shfmt -d "${shell[@]}"
	((${#nix[@]})) && run nixfmt --check "${nix[@]}"
	((${#other[@]})) && run prettier --check "${other[@]}"
else
	((${#shell[@]})) && run shfmt -w "${shell[@]}"
	((${#nix[@]})) && run nixfmt "${nix[@]}"
	((${#other[@]})) && run prettier --write "${other[@]}"
fi
exit "$failed"
