. "$TOOLS/mac/mac.sh"
# builds 12 and 13 beside each other: does the Mac need the iPhone's cures (PERF-4)?
for i in $(seq 500); do [ -f "$DESK/app-13/Khizana.app/Contents/_CodeSignature/CodeResources" ] && grep -q app-13 "$DESK/app.path" && break; sleep 3; done
ear; down; sleep 15
for B in 13 12 13 12; do
  APP="$DESK/app-$B/Khizana.app"; up; place > /dev/null; sleep 10; echo "== build $B, $(sysctl -n vm.loadavg)"; T=110 page < "$DESK/rel/desk-lab/files/speed.js"; [ "$B" = 13 ] && shot "home-13"; down; sleep 3
done; date -u +%T
