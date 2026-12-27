# what stands on the screen, and what runs
bash "$TOOLS/win.sh" look now; tasklist //fo csv | tr -d '"' | cut -d, -f1,2,5 | grep -iE "site|khiz|powershell|setup|reg|nsis|python|node|bash" ; tail -3 "$DESK/a-001/log.txt" 2>/dev/null | tr -d '\000'; ls "$DESK" "$LOCALAPPDATA/Khizana" 2>/dev/null | head -40
