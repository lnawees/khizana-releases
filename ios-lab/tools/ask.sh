#!/bin/bash
# A piece of JavaScript asked of the app's page as it stands.   ask.sh phone|pad < code
for i in $(seq 20); do curl -s -X POST "http://127.0.0.1:9200/eval?d=$1&t=60000" --data-binary @- < "${2:-/dev/stdin}" | tee /tmp/ask.out | grep -q '"ok":' && break; sleep 3; done; cat /tmp/ask.out; echo
