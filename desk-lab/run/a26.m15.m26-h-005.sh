. "$TOOLS/mac/mac.sh"
# a book's PDF and a book of «المطبعة», made by the program itself inside its sandbox
ear; pgrep -x Khizana > /dev/null || up; place > /dev/null
D="$BOX/Documents"; mkdir -p "$D"; date +%T
{ echo "const A = { dir: '$D', sep: '/' };"; cat "$DESK/rel/desk-lab/files/pdfs.js"; } | T=150 page; date +%T
ls -la "$D" "$BOX/tmp" 2>&1 | head -30
cp "$D"/*.pdf "$OUT/" 2>/dev/null; shot 1-after; win
log show --last 3m --style compact --predicate 'process == "Khizana" AND (messageType == error OR messageType == fault)' 2>/dev/null | grep -v "intents\|linkd\|SafeBrowsing\|launchservicesd\|RunningBoard" | tail -15 | cut -c1-260
