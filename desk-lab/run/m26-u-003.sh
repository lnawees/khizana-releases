log show --start "$(date -v-25M '+%Y-%m-%d %H:%M:%S')" --style compact --predicate 'process == "Khizana" AND (messageType == error OR messageType == fault) AND eventMessage CONTAINS[c] "xception"' 2>/dev/null | head -60 | cut -c1-260
echo --- now; pgrep -lx Khizana; P=$(pgrep -nx Khizana); sample $P 2 -file /tmp/s.txt >/dev/null 2>&1; sed -n '/Call graph/,$p' /tmp/s.txt | head -60 | cut -c1-190
