# inside the package: a book's PDF, a book of «المطبعة», Word asked for
export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
w open; sleep 5
D="$USERPROFILE\\Documents\\تجربة"; mkdir -p "$(cygpath "$D")"
node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$DESK/rel/desk-lab/files/pdfs.js")" "$(python -c "import json,sys;print(json.dumps({'dir':sys.argv[1],'sep':chr(92)}))" "$D")"
w look 1-after
ls -la "$(cygpath "$D")"; i=0; for f in "$(cygpath "$D")"/*.pdf; do i=$((i+1)); cp "$f" "$OUT/pdf-$i.pdf"; done; w files | tail -30
w close
