# Windows: what the web view's own keys do in Khizana: search, print, load again, save …
export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
js() { printf '%s' "$1" > "$DESK/js.js"; node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$DESK/js.js")"; }
now() { echo "== $1: $(js 'const { S } = await import("/js/state.js"); window.kzMark ??= Date.now(); return [S.view, "window " + (S.dialog?.kind ?? "-"), "page " + (S.reader?.idx ?? "-"), "keys " + document.hasFocus(), "page begun " + Math.round(performance.now() / 1000) + " s ago"].join(" | ")')"; }
taskkill //F //IM Khizana.exe > /dev/null 2>&1; sleep 1; w open > /dev/null; sleep 7; now "opened"
n=0; for k in '^p' '{F5}' '^r' '{F7}' '^s' '^j' '{F3}' '^g' '^h' '^u' '{F12}' '^+i' '^+s' '^+u' '{F6}' '^e' '^l' '^d' '^n' '^o' '^+n' '{F1}'; do
  n=$((n + 1)); w key "$k" > /dev/null; sleep 1.6; w look "$(printf %02d $n)" > /dev/null; now "$k"; w key '{ESC}' > /dev/null; sleep 0.5; w click 960 600 > /dev/null
done
