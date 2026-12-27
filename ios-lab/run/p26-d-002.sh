# (the walk was stopped before it had the app: the finger, the app, a film of a held verse, then the walk)
pkill -f /tmp/lab/bin/d-001; pkill -f /tmp/lab/bin/b-002; pkill -f tools/boot.sh; sleep 1; uptime
bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5
bash "$TOOLS/app.sh" take w26/c-001
bash "$TOOLS/go.sh" pad -i filmheld
touch /tmp/film.done
