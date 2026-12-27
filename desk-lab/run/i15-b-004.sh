# the copy whose screen keeps its page while it prints (EXP-6)
export TOOLS=$TOOLS/ios; rm -f /tmp/ready; sudo xcode-select -s "$(ls -d /Applications/Xcode_26*.app | sort -V | tail -1)"
time bash "$TOOLS/build.sh" > /tmp/build-4.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-4.txt | head -20; tail -40 /tmp/build-4.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-4.txt; cat /tmp/app.path; touch /tmp/ready
