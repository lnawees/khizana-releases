# the systematic walk first, the random one after it
for i in 1 2 3 4 5 6; do pkill -f monkey.mjs && sleep 6; sleep 1; done; pgrep -fl "go.mjs" | cut -c1-160
