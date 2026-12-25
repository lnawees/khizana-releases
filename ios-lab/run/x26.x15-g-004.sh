pkill -f "a-018/run.sh"; pkill -f "c-021/run.sh"; pkill -f "go.sh"; pkill -f "go.mjs"; pkill -INT -f "recordVideo"; sleep 1; ps ax | grep -c "go.mjs"
