# a note's words, and every box, on iOS 16.4
for i in $(seq 500); do [ -f /tmp/ready-6 ] && break; sleep 3; done; ls -la /tmp/ready-6
bash "$TOOLS/go.sh" pad -i notekeys boxes
