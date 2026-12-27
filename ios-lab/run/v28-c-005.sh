# the strips are walked with the next build: let it begin as soon as «killed» is done
for i in $(seq 1 90); do pgrep -f "go.mjs.*killed" > /dev/null || break; sleep 2; done
sleep 3; pkill -f "go.mjs.*strips"; date -u
