# PERF-4 on an iPhone: every screen frame by frame (after the iPad's, so that neither disturbs the other)
for i in $(seq 4000); do [ -e /tmp/pad-timed ] && break; sleep 1; done
bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5
bash "$TOOLS/go.sh" phone -i first frames
