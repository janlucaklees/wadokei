# What runs in a container: Bun to install the packages and serve the app, and
# the zone tables the timezone generator reads. Format, lint, type check and
# build come from the Nix shell (flake.nix). Debian, not Alpine: the packages'
# native parts are then built for the same libc as the Nix shell's Node.
FROM oven/bun:1.5.0-debian

RUN apt-get update \
	&& apt-get install --yes --no-install-recommends curl tzdata \
	&& rm -rf /var/lib/apt/lists/*

# Compose runs every container as the host user; this only keeps a plain
# `docker run` of the image from running as root.
USER bun
