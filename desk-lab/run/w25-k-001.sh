# (the first trial's installer waited at its window: Git Bash had made «/S» a path)
ps -ef | grep -E 'a-001/run.sh' | grep -v grep | awk '{print $2}' | xargs -r kill -9; taskkill //im site.exe //f; sleep 1; ps -ef | tail -15
