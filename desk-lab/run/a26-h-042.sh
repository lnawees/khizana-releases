. "$TOOLS/mac/mac.sh"
# the Mac's Arabic keyboards: which letter stands on which key (KBD-1 reads words typed on the wrong layout by Windows' own), and Khizana's shortcuts with the Arabic keyboard on
swiftc -O -o "$DESK/keys" "$TOOLS/mac/keys.swift" 2>&1 | grep error
K="$DESK/keys"; "$K" list; "$K" now
for L in Arabic ArabicPC Arabic-AZERTY Arabic-QWERTY Arabic-NorthAfrica; do "$K" table com.apple.keylayout.$L; done
ear; down; APP="$DESK/app-17/Khizana.app"; up; place > /dev/null; sleep 2
"$K" on com.apple.keylayout.Arabic; sleep 1; "$K" now
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true'; sleep 1
echo 'const { S } = await import("/js/state.js"); S.dialog = null; window.kzK = []; addEventListener("keydown", (e) => { if (!/^(Meta|Shift|Control|Alt)/.test(e.key)) kzK.push([e.key, e.code, e.metaKey ? "cmd" : "", e.shiftKey ? "shift" : ""].join(" ")); }, true); return document.hasFocus()' | page
now_() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); const k = kzK.join(" ; "); kzK = []; const a = document.activeElement; return JSON.stringify({ keys: k, tabs: document.querySelectorAll(".wtab").length, on: [...document.querySelectorAll(".wtab")].findIndex((t) => t.matches(".on, [aria-selected=true]")), view: S.view, focus: a.tagName + " " + (a.dataset?.in || a.className || "").toString().slice(0, 20), typed: a.value, scale: S.uiScale ?? "", chosen: String(getSelection()).slice(0, 20), dlg: S.dialog?.kind, menu: S.menu })' | page)"; }
hand key cmd t; sleep 1; now_ "cmd t"
hand key cmd f; sleep 1; now_ "cmd f"
for c in h g v h t; do hand key $c; sleep 0.1; done; sleep 0.8; now_ "typed h g v h t with the Arabic keyboard"; shot arabic
hand key cmd a; sleep 0.4; hand key cmd x; sleep 0.4; now_ "cmd a, cmd x"; hand key cmd v; sleep 0.6; now_ "cmd v"; hand key cmd z; sleep 0.6; now_ "cmd z"
hand key esc; sleep 0.5; hand key cmd 1; sleep 0.8; now_ "cmd 1"; hand key cmd 2; sleep 0.8; now_ "cmd 2"
hand key cmd =; sleep 0.8; now_ "cmd ="; hand key cmd -; sleep 0.8; now_ "cmd -"; hand key cmd 0; sleep 0.8; now_ "cmd 0"
hand key cmd ,; sleep 1.2; now_ "cmd ,"; hand key cmd "["; sleep 1; now_ "cmd ["
hand key cmd w; sleep 1; now_ "cmd w"
"$K" on com.apple.keylayout.US; "$K" now; down; date -u +%T
