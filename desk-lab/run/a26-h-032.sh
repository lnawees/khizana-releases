. "$TOOLS/mac/mac.sh"
# builds 12 (without WebKit's cures), 13 (the trial of them) and 14 (written into the program), one after the other on the same screen: how quickly, and «الكتب» rolled
ear; X=$(tail -1 "$DESK/sharp.txt" | sed 's/.* at //; s/ .*//')
to() { osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$1, $2}" -e 'tell application "System Events" to tell process "Khizana" to set size of window 1 to {1024, 674}' > /dev/null; sleep 1.5; }
for AT in "0 31" "$((X + 80)) 50"; do for B in 14 12 13 14; do
  down; APP="$DESK/app-$B/Khizana.app"; up; sleep 1; to $AT
  echo "== build $B at $AT, $(echo 'return devicePixelRatio + " dots"' | page): $(T=100 page < "$DESK/rel/desk-lab/files/speed.js" | grep "all books" | tr '\n' ';')"
done; done
uptime; date -u +%T
