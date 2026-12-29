#!/bin/bash
# Botları aynı anda çalıştırır ve özetler: araclar/toplu.sh [en çok sn]
cd "$(dirname "$0")"; T=$(mktemp -d)
for t in "durmadan 1" "durmadan 2" "rahat 1" "rahat 2"; do (timeout ${1:-55} node bot.js $t 1 > "$T/${t// /-}") & done; wait
for f in $T/*; do echo "== $(basename $f)"; grep -a "BÖLGE\|BİNA\|BEKÇİ\| SON |\|dalgic" $f | sed 's/| para.*don/|/; s/^ *//; s/BÖLGE/B:/; s/BEKÇİ/K:/' | cut -c1-48 | tr '\n' ';' ; echo; grep -a ÖLÜM $f | awk '{print $2,int($3/40)*40}' | sort | uniq -c | tr '\n' ';'; grep -a UZUN $f | head -3; tail -1 $f | cut -c1-800; done; echo "$T"
