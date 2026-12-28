# the stack the system wrote as Khizana's assertion failed
log show --start "$(date -v-15M '+%Y-%m-%d %H:%M:%S')" --style compact --predicate 'process == "Khizana"' 2>/dev/null > /tmp/k.log; wc -l /tmp/k.log
grep -n -B12 -A70 "NSAssertionHandler handleFailure" /tmp/k.log | cut -c1-260 | head -120
ls -la ~/Library/Containers/org.khizanalibrary.app/Data/tmp ~/Library/Containers/org.khizanalibrary.app/Data/Library/Application\ Support/Khizana | head -40; cat ~/Library/Containers/org.khizanalibrary.app/Data/Library/Application\ Support/Khizana/crash* 2>/dev/null | head -20
