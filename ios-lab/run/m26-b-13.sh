# no film was made since b-10: what stands in the way; then three ways of waiting for the page that came, and the report window, filmed
ps aux | grep -i "[r]ecordVideo" | cut -c1-200
pkill -INT -f "simctl io .*recordVideo"; sleep 2; pkill -9 -f "recordVideo"; sleep 1
U=$(xcrun simctl list devices booted | grep -oE '[0-9A-F]{8}-[0-9A-F-]{27}' | head -1); echo "booted: $U"
rm -f /tmp/try.mp4; (xcrun simctl io "$U" recordVideo --codec=h264 --force /tmp/try.mp4 > /tmp/try.txt 2>&1 & P=$!; sleep 4; kill -INT $P; wait $P); cat /tmp/try.txt; ls -la /tmp/try.mp4
SIDE=1 ONLY="^way(r2|one|fresh)$" bash "$KZ/tools/ios-try/run.sh" moves
SIDE=1 ONLY="^report$" bash "$KZ/tools/ios-try/run.sh" moves
