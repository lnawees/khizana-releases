# the iPhone's own story of the first flick after the page was read again (v26/b-004 «killed»): did the finger land, was it called off?
U=$(cat /tmp/phone.udid); date -u +%T
xcrun simctl spawn "$U" log show --last 12m --style compact --info --debug --predicate 'process == "backboardd" OR process == "Khizana"' > /tmp/story.txt 2>&1; ls -la /tmp/story.txt
grep -n -i -E "digitizer|touch down|phase 4|touchesCancelled|cancel" /tmp/story.txt | cut -c1-260 | tail -80 > "$OUT/touches.txt"; wc -l "$OUT/touches.txt"
grep -n -E "WebContent|webProcess|didTerminate|ProcessTerminat|isScrollEnabled|ScrollView|commit" /tmp/story.txt | cut -c1-260 | tail -150 > "$OUT/web.txt"; wc -l "$OUT/web.txt"
gzip -c /tmp/story.txt > "$OUT/story.txt.gz"; ls -la "$OUT"
