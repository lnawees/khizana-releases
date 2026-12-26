# a tap at any moment after typing: a shelf's name, the first start's name, a bare box; then every box
for i in $(seq 200); do [ -f /tmp/ready-6 ] && break; sleep 3; done; ls -la /tmp/ready-6
WAYS=shelf,welcome,bare bash "$TOOLS/go.sh" phone -i lost2
bash "$TOOLS/go.sh" phone boxes
