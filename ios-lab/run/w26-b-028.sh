# the last box of a long window, over the keyboard; the box windows
for i in $(seq 200); do [ -f /tmp/ready-5 ] && break; sleep 3; done; ls -la /tmp/ready-5
bash "$TOOLS/go.sh" phone -i boxlog boxes
