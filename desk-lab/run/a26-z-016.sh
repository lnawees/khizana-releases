# build 16: the branch with the iPhone thread's last change to the PDF's pages joined in; only once the measuring (h-036) has ended
L="$(dirname "$OUT")/h-036/log.txt"
for i in $(seq 100); do tail -1 "$L" 2>/dev/null | grep -qE '^[0-9]{2}:[0-9]{2}:[0-9]{2}$' && break; sleep 6; done
date -u +%T; tail -1 "$L"
BUILD=16 bash "$TOOLS/mac/build.sh"
date -u +%T
