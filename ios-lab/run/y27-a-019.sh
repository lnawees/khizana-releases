# build 10 put in over build 9: the books, the notes, the letters' size, the page read
rm -rf /tmp/ten.app /tmp/nine.app; cp -R "$(cat /tmp/app.path)" /tmp/ten.app
REF=7a1a84636ee5e581741c7f0cadc3a9fff1156006 bash "$TOOLS/build.sh" 2>&1 | tail -4; cp -R "$(cat /tmp/app.path)" /tmp/nine.app
xcrun simctl terminate "$(cat /tmp/pad.udid)" org.khizanalibrary.app; xcrun simctl uninstall "$(cat /tmp/pad.udid)" org.khizanalibrary.app
echo /tmp/nine.app > /tmp/app.path; bash "$TOOLS/go.sh" pad -i first home bring before
echo /tmp/ten.app > /tmp/app.path; bash "$TOOLS/go.sh" pad -i updated
uptime
