# The app again, with the lab's ear in its page (shell-1 had put the folder back while app-10 was being made): main with all of the widgets
pkill -f "try-10/run.sh"; pkill -f "go.mjs"
for i in $(seq 400); do [ -f /tmp/lab/out/shell-2/exit.txt ] && break; sleep 3; done
xcrun simctl shutdown "$(cat /tmp/pad.udid)" 2>/dev/null
REF=main bash "$TOOLS/build.sh"; grep -c lab-hook "$KZ/app/ui/index.html"
