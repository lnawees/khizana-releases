# an iPad with iOS 16.4: a verse held, whole pages
for i in $(seq 600); do [ -e /tmp/ready-2 ] && break; sleep 3; done
bash "$TOOLS/go.sh" pad -i held mushaf leaf whole reader
