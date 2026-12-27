# the monkey's one lost tap (v26/b-004): what became of that finger
U=$(cat /tmp/phone.udid); date -u +%T
xcrun simctl spawn "$U" log show --last 14m --style compact --info --predicate 'eventMessage CONTAINS "KZE touch" OR eventMessage CONTAINS "touch down without" OR eventMessage CONTAINS "already have a main"' 2>/dev/null | cut -c1-200 > "$OUT/touches.txt"; wc -l "$OUT/touches.txt"; grep -c "KZE touch 4" "$OUT/touches.txt"
grep -n "KZE touch 4" "$OUT/touches.txt" | tail -20
