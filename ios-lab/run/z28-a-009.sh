# iPadOS 27.2: what the page hears of its places as a book is opened from far down «كتبي», forty times, the Mac kept busy: once of thirteen the old place stayed for a frame
export TRACE=1
bash "$TOOLS/build.sh" > /tmp/build-9.txt 2>&1 || { tail -30 /tmp/build-9.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-9.txt
for i in 1 2 3 4; do ( for k in $(seq 420); do head -c 60000000 /dev/zero | md5 > /dev/null; done ) & done
NOFILM=1 TIMES=40 PART='كتبي|Khizana|as it was' bash "$TOOLS/go.sh" pad -i up opening
kill $(jobs -p) 2>/dev/null
uptime
