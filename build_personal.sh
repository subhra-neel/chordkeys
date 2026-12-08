#!/bin/sh
# Builds the personal copy (no trial, no lock) in dist-personal/ for the private Vercel project.
set -e
cd "$(dirname "$0")"
rm -rf dist-personal && mkdir dist-personal
sed 's/^const PERSONAL=false;$/const PERSONAL=true;/' index.html > dist-personal/index.html
grep -q '^const PERSONAL=true;$' dist-personal/index.html
cp sw.js icon-192.png icon-512.png dist-personal/
sed 's/"name":"ChordKeys"/"name":"ChordKeys (personal)"/' manifest.webmanifest > dist-personal/manifest.webmanifest
echo "dist-personal/ built"
