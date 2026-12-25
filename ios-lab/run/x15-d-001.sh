curl -s -m 5 http://127.0.0.1:8100/status | head -c 300; echo
lsof -nP -iTCP -sTCP:LISTEN | cut -c1-140 | head -20
ps -p $(pgrep -f WebDriverAgentRunner-Runner | tr '\n' ',' | sed 's/,$//') -o pid,%cpu,%mem,etime,time,command | cut -c1-200
xcrun simctl spawn "$(cat /tmp/pad.udid)" log show --last 3m --predicate 'process CONTAINS "WebDriverAgent"' --style compact 2>&1 | cut -c1-260 | tail -40
