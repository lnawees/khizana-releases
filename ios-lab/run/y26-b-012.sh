# (the lines of a book, of شرح الكفاية and of the prayers with the newest build)
for i in $(seq 400); do [ -f /tmp/lab/out/c-007/app.pieces ] && break; sleep 3; done
bash "$TOOLS/app.sh" take y26/c-007
bash "$TOOLS/go.sh" pad -i reader inside duas press
