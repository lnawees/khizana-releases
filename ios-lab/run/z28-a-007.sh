# the cure of a page that got too short, built and walked: «رجوع» to a list that got short; pages opened from scrolled ones; the lists as the screen turns
bash "$TOOLS/build.sh" > /tmp/build-7.txt 2>&1 || { tail -30 /tmp/build-7.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-7.txt
bash "$TOOLS/go.sh" pad -i up shorter
bash "$TOOLS/go.sh" pad opening liststay
uptime
