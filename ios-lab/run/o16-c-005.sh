# (the page that gives no answer: what is on the screen, and where its processes stand)
xcrun simctl io booted screenshot --type=jpeg "$OUT/screen.jpg" 2>&1 | tail -1; sips -Z 900 "$OUT/screen.jpg" > /dev/null 2>&1
ps axwwo pid,state,pcpu,etime,command | grep -E "WebContent|Khizana.app/Khizana|WebKit.GPU|WebKit.Networking" | grep -v grep | grep -E "iOS_20E247|Khizana.app" | awk '{print $1,$2,$3,$4,$NF}' | sed 's#/.*/##' | head -12
for P in $(ps axwwo pid,command | grep -E "WebContent|Khizana.app/Khizana" | grep -v grep | grep -E "iOS_20E247|Khizana.app/Khizana" | awk '{print $1}' | head -4); do echo "=== $P"; sudo sample "$P" 1 -mayDie -file /tmp/s-$P.txt > /dev/null 2>&1; grep -E "^ +[0-9]+ Thread|^ +\+ +[0-9]+ " /tmp/s-$P.txt | cut -c1-150 | head -45; done
