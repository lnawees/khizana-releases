#!/bin/bash
# The app one lab built, handed to the others, in pieces the repository takes.   app.sh give    app.sh take <lab>/<lane>-<number>
if [ "$1" = give ]; then
  A=$(cat /tmp/app.path); (cd "$(dirname "$A")" && ditto -c -k --keepParent "$(basename "$A")" /tmp/app.zip)
  (cd "$OUT" && split -b 15000000 /tmp/app.zip app.zip. && ls app.zip.* | wc -l | tr -d ' ' > app.pieces); ls -la "$OUT"/app.*
else
  D="/tmp/lab/rel/ios-lab/out/$2"
  for i in $(seq 500); do [ -f "$D/app.pieces" ] && [ "$(ls "$D"/app.zip.* 2>/dev/null | wc -l | tr -d ' ')" = "$(cat "$D/app.pieces")" ] && break; sleep 5; done
  rm -rf /tmp/given && mkdir -p /tmp/given && cat "$D"/app.zip.* > /tmp/app.zip && ditto -x -k /tmp/app.zip /tmp/given && ls -d /tmp/given/*.app | head -1 > /tmp/app.path; cat /tmp/app.path
fi
