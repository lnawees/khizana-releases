#!/bin/bash
# The app one lab built, handed to the others.   app.sh give    app.sh take <lab>/<lane>-<number>
if [ "$1" = give ]; then
  A=$(cat /tmp/app.path); (cd "$(dirname "$A")" && ditto -c -k --keepParent "$(basename "$A")" "$OUT/app.zip"); ls -la "$OUT/app.zip"
else
  for i in $(seq 500); do [ -f "/tmp/lab/rel/ios-lab/out/$2/app.zip" ] && break; sleep 5; done
  rm -rf /tmp/given && mkdir -p /tmp/given && ditto -x -k "/tmp/lab/rel/ios-lab/out/$2/app.zip" /tmp/given && ls -d /tmp/given/*.app | head -1 > /tmp/app.path; cat /tmp/app.path
fi
