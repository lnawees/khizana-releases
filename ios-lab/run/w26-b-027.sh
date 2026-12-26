# the last box of a long window, over the keyboard; the box windows; where a tap soon after typing goes
for i in $(seq 200); do [ -f /tmp/ready-4 ] && break; sleep 3; done; ls -la /tmp/ready-4
bash "$TOOLS/go.sh" phone -i boxlog lost2
N=1 bash "$TOOLS/go.sh" phone boxes
