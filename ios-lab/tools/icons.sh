#!/bin/bash
# icons.sh <phone|pad> "<pages>": the home screen so, and SpringBoard started again with it
U=$(cat /tmp/$1.udid); F=~/Library/Developer/CoreSimulator/Devices/$U/data/Library/SpringBoard/IconState.plist
python3 "$TOOLS/icons.py" "$F" "$2"
xcrun simctl spawn "$U" launchctl kill SIGKILL system/com.apple.SpringBoard || xcrun simctl spawn "$U" launchctl kickstart -k system/com.apple.SpringBoard
sleep 25; python3 -c "
import plistlib,sys; s=plistlib.load(open(sys.argv[1],'rb')); print('kept', [[(i.get('widgetIdentifier'), i.get('gridSize')) if isinstance(i, dict) else i for i in l] for l in s['iconLists']][:5])" "$F"
xcrun simctl io "$U" screenshot "$OUT/$1-after.png"
