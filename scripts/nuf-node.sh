#!/bin/sh
# Puts Node 22.23.5 (npm included) in /tmp/nuf-node for a nuf job: nuf's own `runtime` needs pnpm, and this site uses npm.
# The download is checked against the SHA-256 in https://nodejs.org/dist/v22.23.5/SHASUMS256.txt before it is unpacked.
set -eu
version=22.23.5
sha=c54118104acc524633b5abe106bbf44a53126ec8b4e5fa105cb92b5d7de8a1a1
file="/tmp/node-v$version-linux-x64.tar.gz"
curl -fsSL --retry 3 -o "$file" "https://nodejs.org/dist/v$version/node-v$version-linux-x64.tar.gz"
echo "$sha  $file" | sha256sum -c -
mkdir -p /tmp/nuf-node
tar -xzf "$file" -C /tmp/nuf-node --strip-components=1
/tmp/nuf-node/bin/node --version
