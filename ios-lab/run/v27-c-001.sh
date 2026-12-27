# (the Mac builds the last commit now: a walk beside it is only slow; it goes on with that commit)
pkill -f "v27-b-001.sh"; pkill -f go.mjs; sleep 2; ps aux | grep -c "go.mjs"; uptime
