# where did the finger go that touched the note's box and brought no keyboard (b-012, 08:58:50 … 08:59:20 UTC)?
date; xcrun simctl spawn "$(cat /tmp/pad.udid)" log show --start "$(date -v-9M '+%Y-%m-%d %H:%M:%S')" --last 12m --style compact --predicate 'eventMessage CONTAINS "KZE"' 2>&1 | head -5 | cut -c1-200
xcrun simctl spawn "$(cat /tmp/pad.udid)" log show --start "2026-12-26 08:58:30" --end "2026-12-26 08:59:40" --style compact --predicate 'eventMessage CONTAINS "KZE"' 2>&1 | grep KZE | cut -c1-260 | head -150
