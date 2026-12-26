#!/bin/bash
# What the page is like this moment, while a walk goes on.   peek.sh pad|phone 'the body of an async function'
curl -s -m 25 -X POST "http://127.0.0.1:9200/eval?d=$1&t=20000" --data-binary "$2"; echo
