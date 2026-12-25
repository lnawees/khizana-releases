for i in 1 2 3; do bash "$TOOLS/go.sh" phone tap | grep -v "page began" | head -12; done
bash "$TOOLS/go.sh" phone home reader
