#!/usr/bin/env bash
# Runs a tool that loads code from the project's dependencies (ESLint, tsc, a
# bundler, unit tests): it sees this checkout and the Nix store, no home folder
# and no network. Call it inside the Nix shell:
#   nix develop -c scripts/isolated.sh node_modules/.bin/eslint .
set -euo pipefail

root=$(git rev-parse --show-toplevel)

# A GitHub runner is thrown away afterwards, and Ubuntu blocks this by default.
if [[ ${GITHUB_ACTIONS:-} == true ]]; then
	cd "$root"
	exec "$@"
fi

# What could start code on the host later stays read-only.
keep=()
for path in .git .claude .vscode .lefthook lefthook.yml mise.toml flake.nix scripts devtools; do
	keep+=(--ro-bind-try "$root/$path" "$root/$path")
done

exec bwrap --unshare-all --die-with-parent --new-session --clearenv \
	--ro-bind /nix/store /nix/store --proc /proc --dev /dev --tmpfs /tmp \
	--symlink "$(realpath "$(command -v env)")" /usr/bin/env \
	--symlink "$(realpath "$(command -v bash)")" /bin/sh \
	--bind "$root" "$root" "${keep[@]}" --chdir "$root" \
	--setenv PATH "$PATH" --setenv HOME /tmp -- "$@"
