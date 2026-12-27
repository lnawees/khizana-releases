. "$TOOLS/mac/mac.sh"
# what the Mac itself changes in the words typed in Khizana's search box (its spelling and its capitals), and whether a box may ask it not to
cat > "$DESK/spell.swift" <<'SW'
import AppKit
let c = NSSpellChecker.shared
print("languages", c.availableLanguages.joined(separator: " ")); print("preferred", c.userPreferredLanguages.joined(separator: " "), "finds the language:", c.automaticallyIdentifiesLanguages)
print("puts right:", NSSpellChecker.isAutomaticSpellingCorrectionEnabled, "capitals:", NSSpellChecker.isAutomaticCapitalizationEnabled, "replaces:", NSSpellChecker.isAutomaticTextReplacementEnabled, "quotes:", NSSpellChecker.isAutomaticQuoteSubstitutionEnabled, "dashes:", NSSpellChecker.isAutomaticDashSubstitutionEnabled, "full stop:", NSSpellChecker.isAutomaticPeriodSubstitutionEnabled)
for w in ["الاصول", "كفايه", "الغنايم", "ادريس", "المكاسب", "الهدايه"] { print(w, c.checkSpelling(of: w, startingAt: 0).length, c.correction(forWordRange: NSRange(location: 0, length: (w as NSString).length), in: w, language: "ar", inSpellDocumentWithTag: 0) ?? "-") }
SW
swift "$DESK/spell.swift" 2>&1 | tail -n 10
ear; down; APP="$DESK/app-18/Khizana.app"; up; place > /dev/null; sleep 2
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true'; sleep 1
echo 'const { S } = await import("/js/state.js"); S.dialog = null; return document.hasFocus()' | page
hand key cmd+t; sleep 1.2
words() { python3 - "$1" <<'PY'
import sys
row = dict(zip("ضصثقفغعهخحجةشسيبلاتنمكظطذدزرو", ["q","w","e","r","t","y","u","i","o","p","[","]","a","s","d","f","g","h","j","k","l",";","z","x","c","v","b","n","m"]))
print(" ".join("space" if c == " " else row[c] for c in sys.argv[1]))
PY
}
typed() { echo "$1: $(echo 'const a = document.activeElement; return JSON.stringify([a.value, a.getAttribute("autocorrect"), a.spellcheck])' | page)"; }
try_() { hand key cmd+f; sleep 0.6; hand key cmd+a; sleep 0.2; hand key delete; sleep 0.2; for c in $2; do hand key "$c"; sleep 0.12; done; sleep 1; typed "$1"; shot "$3"; }
"$DESK/keys" on com.apple.keylayout.US; sleep 0.5
try_ "english: hgvht]" "h g v h t ]" en1; try_ "english: hgh'g " "h g h ' g space" en2; try_ "english: hglhj " "h g l h j space" en3
"$DESK/keys" on com.apple.keylayout.Arabic; sleep 0.5
for w in "الاصول " "كفايه " "الغنايم " "ابن ادريس " "الهدايه في " "جواهر الكلام "; do try_ "arabic: $w" "$(words "$w")" "ar$((++i))"; done
echo 'window.kzOff = (e) => { if (e.target.matches?.("input")) { e.target.setAttribute("autocorrect", "off"); e.target.spellcheck = false; } }; addEventListener("focusin", kzOff); return 1' | page
hand key esc; sleep 0.4; hand key esc; sleep 0.4; hand key cmd+t; sleep 1
echo "--- asked not to"
"$DESK/keys" on com.apple.keylayout.US; sleep 0.5
try_ "english: hgvht]" "h g v h t ]" off-en1; try_ "english: hgh'g " "h g h ' g space" off-en2; try_ "english: hglhj " "h g l h j space" off-en3
"$DESK/keys" on com.apple.keylayout.Arabic; sleep 0.5
for w in "الاصول " "كفايه " "الغنايم " "ابن ادريس " "الهدايه في " "جواهر الكلام "; do try_ "arabic: $w" "$(words "$w")" "off-ar$((++j))"; done
"$DESK/keys" on com.apple.keylayout.US; down; date -u +%T
