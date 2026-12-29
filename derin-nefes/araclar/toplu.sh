#!/bin/bash
# Botları aynı anda çalıştırır ve özetler: araclar/toplu.sh [en çok sn] [ilk tohum]
cd "$(dirname "$0")"; T=$(mktemp -d); a=${2:-1}
for t in "durmadan $a" "durmadan $((a+1))" "rahat $a" "rahat $((a+1))"; do (timeout ${1:-55} node bot.js $t 1 > "$T/${t// /-}") & done; wait
for f in $T/*; do echo "== $(basename $f)"; echo "bölge: $(grep -a BÖLGE $f | awk '{printf "%s ", $1}') | bina: $(grep -a BİNA $f | awk '{printf "%s ", $1}') | bekçi: $(grep -a BEKÇİ $f | awk '{printf "%s ", $1}')"; echo "ölüm: $(grep -a ÖLÜM $f | awk '{print $2}' | sort | uniq -c | tr '\n' ' ')"; grep -a "UZUN\|SUDA" $f | head -3; tail -1 $f | cut -c1-700; done; rm -r "$T"
