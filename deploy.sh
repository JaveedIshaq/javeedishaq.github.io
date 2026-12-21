#!/bin/bash
# Build the Astro site and publish dist/ to the gh-pages branch (served at www.javeedishaq.com).
set -e
cd "$(dirname "$0")"
npm run build
touch dist/.nojekyll            # let GitHub Pages serve the _astro/ folder
[ -f dist/CNAME ] || echo "www.javeedishaq.com" > dist/CNAME
cd dist
git init -q
git checkout -q -b gh-pages
git add -A
git commit -q -m "Deploy $(date '+%Y-%m-%d %H:%M')"
git push --force https://github.com/JaveedIshaq/javeedishaq.github.io.git gh-pages
rm -rf .git
echo "Deployed. GitHub Pages updates in 1–2 minutes: https://www.javeedishaq.com"
