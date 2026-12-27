# (a page that gave no answer for half a minute while five flicks came: is it busy, and with what?)
ps axo pid,pcpu,etime,comm -r | grep -i "WebContent\|Khizana" | head -5
bash "$TOOLS/peek.sh" pad 'const { S } = await import("/js/state.js"); return [S.view, S.reader && S.reader.idx, innerWidth, innerHeight, document.body.className]' || true
P=$(ps axo pid,pcpu,comm -r | grep "WebKit.WebContent" | head -1 | awk '{print $1}'); [ -n "$P" ] && sample "$P" 2 -mayDie -file /tmp/sample.txt > /dev/null 2>&1; head -c 9000 /tmp/sample.txt
