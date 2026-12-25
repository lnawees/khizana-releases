P="$(cat /tmp/pad.udid)"
xcrun simctl spawn "$P" defaults read com.apple.springboard | cut -c1-200 | head -60
echo ----; xcrun simctl spawn "$P" defaults read -g | grep -iE "window|multitask|chamois|medusa" | head
D="$HOME/Library/Developer/CoreSimulator/Devices/$P/data/Library/Preferences"; ls "$D" | grep -iE "spring|front|window|multi" 
R=$(xcrun simctl list runtimes -j | python3 -c 'import json,sys; print([r["bundlePath"] for r in json.load(sys.stdin)["runtimes"] if r["name"]=="iOS 26.2"][0])')
echo "$R"; S="$R/Contents/Resources/RuntimeRoot"
ls "$S/System/Library/PreferenceBundles" "$S/System/Library/PrivateFrameworks" 2>/dev/null | grep -iE "multitask|chamois|windowing|SpringBoardFoundation" | head
for f in "$S/System/Library/PrivateFrameworks/SpringBoardFoundation.framework/SpringBoardFoundation" "$S/System/Library/PrivateFrameworks/SpringBoard.framework/SpringBoard" "$S/System/Library/CoreServices/SpringBoard.app/SpringBoard"; do [ -f "$f" ] && { echo "$f"; strings - "$f" | grep -iE "^SB[A-Za-z]*(Chamois|Windowing|Multitasking|Medusa|FullScreen)[A-Za-z]*(Enabled|Mode|Preference|Default)[A-Za-z]*$" | sort -u | head -40; }; done
