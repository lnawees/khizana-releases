# the last build: a verse held, on iOS 26.5, then on 17.5
for i in $(seq 400); do [ -e /tmp/ready-3 ] && break; sleep 3; done
bash "$TOOLS/go.sh" phone -i held seltap grab filmheld handles mushaf
