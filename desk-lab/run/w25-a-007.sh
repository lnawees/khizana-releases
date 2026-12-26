# inside the package: a book's PDF, a book of «المطبعة», Word asked for; what the program's file asks of Windows; the notification pressed
export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
w install "$(cygpath -w "$DESK/pkg/Khizana-1.1.0-7-store.msix")"
w port 9333
w open; sleep 5
D="$USERPROFILE\\Documents\\تجربة"; mkdir -p "$(cygpath "$D")"
node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$DESK/rel/desk-lab/files/pdfs.js")" "$(python -c "import json,sys;print(json.dumps({'dir':sys.argv[1],'sep':chr(92)}))" "$D")"
w look 1-after; w who
ls -la "$(cygpath "$D")"; cp "$(cygpath "$D")"/*.pdf "$OUT/" ; w files
w close
DB=$(ls -d "/c/Program Files/Microsoft Visual Studio"/*/*/VC/Tools/MSVC/*/bin/Hostx64/x64/dumpbin.exe 2>/dev/null | tail -1); "$DB" //nologo //dependents "$(cygpath -w "$KZ/target/release/Khizana.exe")" | grep -i dll
python "$(cygpath -w "$TOOLS/news.py")" 8094 > "$OUT/news.txt" 2>&1 &
S=$!; sleep 1; python "$(cygpath -w "$TOOLS/state.py")" http://127.0.0.1:8094/news
w run news; sleep 7; w win n; sleep 2; w press 'رسالة تجربة من مكتبة خزانة'; sleep 9; w look 2-pressed; w who
w close; kill $S
