#!/usr/bin/env bash
# Downloads the public-domain source texts into ./data (not committed to git).
#   KJV + WEB  -> midvash/bible-data (structured JSON, OSIS book codes)
#   BSB        -> nigelmsipa/public-domain-bibles (verbatim copy of the official
#                 tab-separated bsb.txt from bereanbible.com)
# If you prefer the official file, download https://bereanbible.com/bsb.txt
# and pass it with:  npm run data:import -- --bsb path/to/bsb.txt
set -euo pipefail
mkdir -p data
cd data
if [ ! -d bible-data ]; then
  git clone --depth 1 https://github.com/midvash/bible-data.git
fi
if [ ! -d public-domain-bibles ]; then
  git clone --depth 1 https://github.com/nigelmsipa/public-domain-bibles.git
fi
echo "Done. Sources are in ./data"
