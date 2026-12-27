# iPadOS 16.4: the lists that scroll inside a page (a book's index at the heading read, a search's results), opened far down and thrown, filmed on its side and upright
bash "$TOOLS/go.sh" pad -i side inner
( cd /tmp/lab/out/a-021 && for f in pad-*-small.mp4; do mv "$f" "side-$f"; done )
bash "$TOOLS/go.sh" pad up inner
uptime
