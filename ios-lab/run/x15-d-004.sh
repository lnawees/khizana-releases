for i in $(seq 20); do curl -s -m 3 http://127.0.0.1:8101/status > /tmp/st.json && break; sleep 1; done; head -c 300 /tmp/st.json; echo
xcrun simctl spawn "$(cat /tmp/pad.udid)" log show --last 2m --predicate 'process CONTAINS "WebDriverAgent" AND (messageType == error OR eventMessage CONTAINS "ServerURL" OR eventMessage CONTAINS "Failed")' --style compact 2>&1 | cut -c1-300 | tail -8
