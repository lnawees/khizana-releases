pkill -f "bin/home-1/"; pkill -f go.mjs
U=$(cat /tmp/phone.udid); D=~/Library/Developer/CoreSimulator/Devices/$U/data/Library/SpringBoard
ls -la $D; python3 -c "
import plistlib,sys; s=plistlib.load(open(sys.argv[1],'rb')); print([[(i.get('widgetIdentifier'), i.get('gridSize'), i.get('displayName')) if isinstance(i, dict) else i for i in l] for l in s['iconLists']])" $D/IconState.plist
xcrun simctl spawn "$U" log show --last 6m --style compact --predicate 'process == "SpringBoard" AND (eventMessage CONTAINS[c] "khizana" OR eventMessage CONTAINS[c] "icon state" OR eventMessage CONTAINS[c] "iconstate" OR eventMessage CONTAINS[c] "layout")' 2>/dev/null | cut -c1-420 | head -120
