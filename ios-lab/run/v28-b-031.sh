# the pages' last pixel as they come to rest: built, and the thrown book followed by its words again
bash "$TOOLS/build.sh" 2>&1 | tail -4 && bash "$TOOLS/go.sh" phone -i throwwords
uptime
