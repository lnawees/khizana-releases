until [ -f "$DESK/built" ]; do sleep 3; done
. "$TOOLS/mac/mac.sh"
. "$TOOLS/mac/scroll.sh"
ear; down; books; up; quiet; down; up; place; sleep 6
watch_; shot 01-home; what "home, fresh"
for x in 40 250 512 760 990; do try_ "home x=$x" $x 420 0 -300 12 1; done
top_; for y in 60 90 150 250 350 550 650; do try_ "home y=$y" 512 $y 0 -300 12 1; top_; done
try_ "home, first step sideways (1,0)" 512 420 0 -300 12 1 1 0; top_
try_ "home, first step sideways (-1,0)" 512 420 0 -300 12 1 -1 0; top_
try_ "home, first step (3,-1)" 512 420 0 -300 12 1 3 -1; top_
try_ "home, first step nothing" 512 420 0 -300 12 1 0 0; top_
try_ "home, a little askew" 512 420 40 -300 12 1 1 -1; top_
try_ "home, very small first steps" 512 420 0 -30 30 0 0 -1; top_
try_ "home, pulled down at its top" 512 420 0 200 12 1; try_ "home, then on" 512 420 0 -300 12 1; top_
notch_ "home, a mouse" 512 420; top_
book_; try_ "in a book" 512 420 0 -200 12 1; try_ "in a book, sideways first" 512 420 0 -200 12 1 1 0; shot 02-book
home_; what "home, after a book"; try_ "home after a book" 512 420 0 -300 12 1; top_; try_ "home after a book, sideways first" 512 420 0 -300 12 1 1 0; top_; shot 03-home-after
view_ settings; try_ "settings" 512 420 0 -300 12 1; top_; view_ mybooks; try_ "mybooks" 512 420 0 -300 12 1; top_
