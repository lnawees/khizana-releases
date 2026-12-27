# (what 16.4 tells of as it is turned; the rest of b-007's walk can wait)
pkill -f "reader inside sheets"; sleep 2; pkill -f "tools/walk.mjs"; pkill -f "tools/go.mjs"; sleep 1
bash "$TOOLS/go.sh" phone turntrace
