# the iPad's walk takes the handles as a quick finger does; the wait on them is tried by itself
for f in sel selmore; do cp "$TOOLS/i/steps/$f.mjs" "$DESK/bin/t-004/tools/i/steps/$f.mjs"; done; grep -c "first = 40" "$DESK/bin/t-004/tools/i/steps/sel.mjs"; ps -axo etime,command | grep -v grep | grep "go.mjs\|boot.sh" | cut -c1-140
