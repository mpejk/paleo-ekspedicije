#!/bin/bash
# bash testovi/redom.sh <profil> <izlaz> [WxH] [krajevi…]: svih osam krajeva redom s jednim stvarnim dnevnikom (profil napravi cijela.cjs).
# Kraj koji ne stigne u roku nastavlja se iz istog dnevnika, kao kad dijete zatvori igru i vrati se.
P=$1; O=$2; V=${3:-440x956}; shift 3; K=${*:-k_gobi k_alberta k_morrison k_kemkem k_patagonija k_solnhofen k_yukon k_krapina}; mkdir -p "$O"; export PROFIL=$P; LOSE=0
for k in $K; do
  echo "== $k $(date +%H:%M:%S)"; timeout 260 node testovi/most.cjs "$k" "$O/$k-most" "$V" > "$O/$k-most.log" 2>&1; r=$(tail -n1 "$O/$k-most.log" | cut -c1-120); echo "   most: $r"; [ "$r" = PROŠLO ] || LOSE=$((LOSE+1))
  for i in 1 2 3; do
    timeout 700 node testovi/kraj.cjs "$k" "$O/$k-$i" "$V" 640 > "$O/$k-$i.log" 2>&1; r=$(tail -n1 "$O/$k-$i.log" | cut -c1-120); g=$(grep -c "KRAJ KRAJA" "$O/$k-$i.log"); echo "   $i: $r, dovršen: $g"; [ "$r" = PROŠLO ] || LOSE=$((LOSE+1)); [ "$g" -gt 0 ] && break
  done
  [ "$g" -gt 0 ] || { echo "NIJE DOVRŠEN $k"; LOSE=$((LOSE+1)); }
done
echo "== kraj igre $(date +%H:%M:%S)"; timeout 200 node testovi/most.cjs kraj_igre "$O/kraj" "$V" > "$O/kraj.log" 2>&1; r=$(tail -n1 "$O/kraj.log" | cut -c1-120); echo "   $r"; [ "$r" = PROŠLO ] || LOSE=$((LOSE+1))
[ $LOSE = 0 ] && echo "SVE U REDU" || echo "LOŠE $LOSE"
