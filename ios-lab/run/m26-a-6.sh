# why the page does not answer
tail -30 /tmp/page-pad.log | cut -c1-500; echo; tail -5 /tmp/ear.log; lsof -nP -i :9200 | head; ps aux | grep -E "Khizana.app/Khizana|serve.mjs|WebContent" | grep -v grep | cut -c1-200 | head
curl -s -m 5 http://127.0.0.1:9200/live; echo; ls -la /tmp/*.udid /tmp/app.path; cat /tmp/app.path
xcrun simctl spawn "$(cat /tmp/pad.udid)" log show --last 4m --style compact --predicate 'process == "Khizana"' 2>/dev/null | grep -iE "error|fail|ATS|9200|denied|khizana" | tail -25 | cut -c1-260
