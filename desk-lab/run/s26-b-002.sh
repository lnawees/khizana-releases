# the app anew, with the cure
until [ -f "$DESK/rel/desk-lab/out/s26/u-001/exit.txt" ] || [ $((++n)) -gt 60 ]; do sleep 5; done
export TOOLS=$TOOLS/i/tools; rm -f /tmp/ready2; time bash "$TOOLS/build.sh" 2>&1 | grep -v "^ *Compiling" | tail -5 && touch /tmp/ready2; uptime
