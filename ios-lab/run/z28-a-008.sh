# a book opened from far down «كتبي» stood for one frame at the old place, once of three (a-007): the same ten times, with every place the program puts the page at told
bash "$TOOLS/build.sh" > /tmp/build-8.txt 2>&1 || { tail -30 /tmp/build-8.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-8.txt
NOFILM=1 TIMES=10 PART='كتبي|Khizana|as it was' bash "$TOOLS/go.sh" pad -i up opening
uptime
