export PYTHONIOENCODING=utf-8
w() { echo "--- $*"; bash "$TOOLS/win.sh" "$@"; }
w open; sleep 3; w place 160 60 1500,940; sleep 1
w click 910 413; w type "تجربة"; w look 1-typed; w key "{ENTER}"; sleep 6; w look 2-home
w click 1610 285; sleep 3; w look 3-mine
w close
python "$(cygpath -w "$TOOLS/news.py")" 8092 > "$OUT/news.txt" 2>&1 &
S=$!; sleep 1; python "$(cygpath -w "$TOOLS/state.py")" http://127.0.0.1:8092/news
w run news; sleep 5; w look 4-notification; cat "$OUT/news.txt" "$APPDATA/Khizana/news-state.json"; echo
# (the notification pressed: Khizana opens at the message)
w click 1700 900; sleep 8; w look 5-pressed; w close; kill $S
# a new version over it
(cd "$KZ/app" && node windows-store/pack.mjs ../target/release/Khizana.exe "$DESK/pkg" 7)
env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$TOOLS/win-sign.ps1")" -Folder "$(cygpath -w "$DESK/pkg")"
w install "$(cygpath -w "$DESK/pkg/Khizana-1.1.0-7-store.msix")"; w inside "$(cygpath -w "$TOOLS/inside.ps1")" "$(cygpath -w "$OUT/inside.txt")"
w open; sleep 6; w look 6-new-version; w books; w close
# the website's own program beside it: the same library, one window at a time
w site; w openx "$(cygpath -w "$LOCALAPPDATA/Khizana/Khizana.exe")"; sleep 4; w who; w look 7-website; w tasks
w open; sleep 3; w who; w close; w open; sleep 3; w openx "$(cygpath -w "$LOCALAPPDATA/Khizana/Khizana.exe")"; w who; w close
w uninstall; sleep 2; w files; w books; w tasks
w openx "$(cygpath -w "$LOCALAPPDATA/Khizana/Khizana.exe")"; sleep 5; w look 8-website-after; w close
