# the last trial: the app as the branch is now
bash "$TOOLS/wda.sh" > /tmp/wda.log 2>&1; tail -1 /tmp/wda.log | cut -c1-200
bash "$TOOLS/build.sh" > /tmp/build-z1.log 2>&1; grep -E "^khizana|^built|error:|BUILD" /tmp/build-z1.log | tail -6 | cut -c1-300
bash "$TOOLS/boot.sh" pad "iPad (A16)" > /tmp/boot-pad.log 2>&1; grep -E "^pad|real|no " /tmp/boot-pad.log | head -4
