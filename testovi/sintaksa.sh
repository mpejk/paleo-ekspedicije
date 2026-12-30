#!/bin/bash
# provjera sintakse svih modula: svaki se čita kao pravi ES modul, jer --check na .js zna prešutjeti grešku
cd "$(dirname "$0")/../site/js" || exit 1; T=$(mktemp -d); l=0
for f in *.js; do cp "$f" "$T/${f%.js}.mjs"; node --check "$T/${f%.js}.mjs" 2>"$T/e" || { echo "GREŠKA $f"; head -5 "$T/e"; l=1; }; done
rm -rf "$T"; [ $l = 0 ] && echo "sintaksa provjerena"; exit $l
