# a little cover's shadow in the list, its blur and its corners
uptime
VIEWS='list|pictures list|pictures covers' SET=shade WAYS='as it is|no shadow|the ring alone|corners alike in px|square|blur 5|blur 5, corners alike|blur 5, square|blur 3, corners alike|no blur|again' bash "$TOOLS/go.sh" phone -i scrollcost
VIEWS='list' SET=shade WAYS='no cloth|no ornaments|no shadow, no cloth, no ornaments' bash "$TOOLS/go.sh" phone scrollcost
uptime
touch /tmp/phone-done4
