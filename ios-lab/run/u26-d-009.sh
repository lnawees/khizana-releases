# the monkey waits till every list has stood still for a third of a second (a touch on a list that still glides is never told to the page: WebKit's
# own, «isInterruptingDeceleration»): a tap lost now would be the program's
for s in 74 75 71 72; do SEED=$s COUNT=160 bash "$TOOLS/go.sh" phone monkey; done
