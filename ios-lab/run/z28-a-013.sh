# iPadOS 27.2, khizana 4b01b24f4f2c21761f8d29cbca27c66eebb632a3: main with the tools' covers changed from the portal and made for the screen's dots (KID-14, KID-15), and a found word's place, a full screen from the first frame of a book
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin claude/project-thread-6phqo4 && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 4b01b24f4f2c21761f8d29cbca27c66eebb632a3 ] && break; sleep 8; done
unset WAYS PLACES MERGE
bash "$TOOLS/build.sh" > /tmp/build-n.txt 2>&1 || { tail -30 /tmp/build-n.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-n.txt
bash "$TOOLS/go.sh" pad -i up found
( cd /tmp/lab/out/a-013 && for f in pad-*-small.mp4; do mv "$f" "up-$f"; done )
bash "$TOOLS/go.sh" pad side found
uptime
