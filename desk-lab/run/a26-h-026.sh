. "$TOOLS/mac/mac.sh"
# how quickly builds 11 and 12 open their places and roll «الكتب», one after the other, twice, with nothing else at work
for i in $(seq 500); do [ -f "$DESK/app-12/Khizana.app/Contents/_CodeSignature/CodeResources" ] && grep -q app-12 "$DESK/app.path" && break; sleep 3; done
ear; down; sleep 15
for B in 11 12 11 12; do
  APP="$DESK/app-$B/Khizana.app"; up; place > /dev/null; sleep 10; echo "== build $B, $(sysctl -n vm.loadavg)"; T=110 page < "$DESK/rel/desk-lab/files/speed.js"; down; sleep 3
done; date -u +%T
