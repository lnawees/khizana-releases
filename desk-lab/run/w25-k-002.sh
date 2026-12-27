ps -ef | grep -E 'a-002/run.sh' | grep -v grep | awk '{print $2}' | xargs -r kill -9; taskkill //im OpenWith.exe //f; taskkill //im Khizana.exe //f; true
