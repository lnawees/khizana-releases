# WID-8: Khizana on this Mac, and the gallery with its widgets
shot() { screencapture -x -t jpg "$OUT/$1.jpg"; }
for i in $(seq 1100); do [ -f /tmp/lab/out/desk-2/exit.txt ] && break; sleep 3; done
sudo rm -rf /Applications/Khizana.app; ditto "$(cat /tmp/mac-app.path)" /Applications/Khizana.app; open /Applications/Khizana.app; sleep 25; shot 1-khizana
G=~/Library/Group\ Containers/group.org.khizanalibrary.app; ls -la "$G/widgets" 2>&1 | sed "s#$HOME#~#g" | head -12
osascript -e 'tell application "System Events" to set visible of process "Khizana" to false'; sleep 1
/tmp/hand key esc; sleep 1; /tmp/hand right 300 500; sleep 3; /tmp/hand click 382 594; sleep 8; shot 2-gallery
/tmp/hand text "خزانة"; sleep 6; shot 3-search
pluginkit -mAvvv -p com.apple.widgetkit-extension 2>/dev/null | grep -A3 -i khizana | cut -c1-160; ls -t ~/Library/Logs/DiagnosticReports | head -4
