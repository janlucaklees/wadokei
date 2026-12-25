#!/usr/bin/env bash
# Refuses a pushed tag unless it is an annotated vMAJOR.MINOR.PATCH with a
# message. lefthook passes the refs being pushed on stdin.
set -euo pipefail

while read -r local_ref _ _ _; do
	case "$local_ref" in refs/tags/*) ;; *) continue ;; esac
	tag=${local_ref#refs/tags/}
	if ! printf '%s\n' "$tag" | grep -qE '^v[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.-]+)?$'; then
		echo "Refused tag '$tag': it must be a version, vMAJOR.MINOR.PATCH." >&2
		exit 1
	fi
	if [ "$(git for-each-ref "$local_ref" --format='%(objecttype)')" != tag ]; then
		echo "Refused tag '$tag': it must be annotated." >&2
		exit 1
	fi
	if [ -z "$(git for-each-ref "$local_ref" --format='%(contents)')" ]; then
		echo "Refused tag '$tag': it needs a message." >&2
		exit 1
	fi
done
