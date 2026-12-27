# the touch that the system called off (phase 4) at 08:59:05.210: what else happened then?
U=$(cat /tmp/pad.udid); date
xcrun simctl spawn "$U" log show --info --debug --start "2026-12-26 08:59:02" --end "2026-12-26 08:59:07" --style compact 2>/dev/null > /tmp/then.txt; wc -l /tmp/then.txt; awk '{print $4}' /tmp/then.txt | sed 's/\[.*//' | sort | uniq -c | sort -rn | head -20
echo ---; awk '$2 >= "08:59:04.900" && $2 <= "08:59:05.450"' /tmp/then.txt | grep -v "CoreAnalytics\|locationd\|searchd" | cut -c12-420 | head -220
