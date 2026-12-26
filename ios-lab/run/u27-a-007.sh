for i in $(seq 600); do git -C /tmp/lab-none status >/dev/null 2>&1; curl -sf -o /dev/null "https://raw.githubusercontent.com/lnawees/khizana-releases/claude/project-thread-6phqo4/ios-lab/out/y26/c-006/app.pieces" && break; sleep 5; done
bash "$TOOLS/app.sh" take y26/c-006
bash "$TOOLS/go.sh" pad -i news turnglide turn mine
