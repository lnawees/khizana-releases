ps aux | grep -v grep | grep recordVideo | cut -c1-220
pkill -INT -f recordVideo; sleep 6; ps aux | grep -v grep | grep recordVideo | cut -c1-120
ls -la /tmp/lab/out/a-012/ | tail -8
for f in down up; do [ -s /tmp/lab/out/a-012/phone-$f.mp4 ] && cp /tmp/lab/out/a-012/phone-$f.mp4 "$OUT/$f.mp4"; done
ls -la "$OUT"
