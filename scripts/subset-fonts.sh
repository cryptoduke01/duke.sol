#!/bin/sh
# Fetch the original Latin web subset and the static face used by next/og.
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
curl -fsSL 'https://fonts.gstatic.com/s/lora/v37/0QIvMX1D_JOuMwr7I_FMl_E.woff2' -o "$work/lora.woff2"
curl -fsSL 'https://raw.githubusercontent.com/cyrealtype/Lora-Cyrillic/main/fonts/ttf/Lora-Medium.ttf' -o "$work/lora-medium.ttf"
echo "6b102ab35aa1f2b315788bb4853434ed1e52137603bf7a3da71a682276748d45  $work/lora.woff2" | shasum -a 256 -c -
echo "0342ce54e8f3ce352e01cc056e0c355ec6190b6da2eaad815400211eebba1f9a  $work/lora-medium.ttf" | shasum -a 256 -c -
cp "$work/lora.woff2" public/fonts/
cp "$work/lora-medium.ttf" scripts/
curl -fsSL 'https://raw.githubusercontent.com/google/fonts/main/ofl/lora/OFL.txt' -o public/fonts/lora-OFL.txt
