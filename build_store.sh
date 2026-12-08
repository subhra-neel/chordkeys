#!/bin/sh
# Builds the Play Store copy in store/ from the personal copy.
# The same index.html turns the trial and unlock on when it runs from /store/.
set -e
cd "$(dirname "$0")"
mkdir -p store
cp index.html sw.js icon-192.png icon-512.png store/
sed 's/"name":"ChordKeys (personal)"/"name":"ChordKeys"/' manifest.webmanifest > store/manifest.webmanifest
echo "store/ rebuilt from version $(grep -o "VERSION='[0-9.]*'" sw.js)"
