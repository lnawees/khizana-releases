# why no film is made of the opened pages, and which copy of the notebook this app holds
df -h / | tail -1; ls -la /tmp/lab/out/b-006/ | head -20
f=$(ls /tmp/lab/out/b-006/*.mp4 | head -1); avconvert --preset Preset1280x720 --source "$f" --output /tmp/try-small.mp4 --replace 2>&1 | tail -3; echo "avconvert $?"; ls -la /tmp/try-small.mp4
grep -c "letter by letter" "$KZ/app/ui/js/noteedit.js"; git -C "$KZ" log --format='%h %s' -6 | cat
uptime
