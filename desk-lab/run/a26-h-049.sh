# GitHub's Macs ask programs for less motion, so all that was tried on them till now was Khizana without its movements: may that be put as a new Mac has it?
say_() { cat > "$DESK/motion.swift" <<'SW'
import AppKit
let w = NSWorkspace.shared
print("less motion:", w.accessibilityDisplayShouldReduceMotion, "less glass:", w.accessibilityDisplayShouldReduceTransparency, "more contrast:", w.accessibilityDisplayShouldIncreaseContrast, "not by colour:", w.accessibilityDisplayShouldDifferentiateWithoutColor)
SW
swift "$DESK/motion.swift"; }
say_
for d in com.apple.universalaccess com.apple.Accessibility; do echo "$d:"; defaults read $d 2>&1 | grep -iE "motion|transpar|contrast" | tr -d '\n'; echo; sudo defaults read $d 2>&1 | grep -iE "motion|transpar|contrast" | tr -d '\n'; echo; done
ls -la /Library/Preferences | grep -iE "universalaccess|Accessibility"; defaults read /Library/Preferences/com.apple.universalaccess 2>&1 | head -5
defaults write com.apple.universalaccess reduceMotion -bool false; echo "written: $?"
defaults write com.apple.Accessibility ReduceMotionEnabled -int 0; echo "written: $?"
sleep 1; say_
notifyutil -p com.apple.accessibility.cache.reduce.motion 2>/dev/null; notifyutil -p com.apple.universalaccess.reduceMotion 2>/dev/null
killall cfprefsd 2>/dev/null; sleep 2; say_
defaults read com.apple.universalaccess reduceMotion; date -u +%T
