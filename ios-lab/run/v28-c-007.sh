# (b-022 has walked it a moment ago)
for i in $(seq 120); do if pgrep -f "steps/ended.mjs" > /dev/null; then pkill -f "steps/ended.mjs"; echo passed over; break; fi; sleep 2; done
