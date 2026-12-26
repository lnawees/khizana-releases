for i in $(seq 400); do [ -f /tmp/ready-7 ] && break; sleep 5; done
bash "$TOOLS/go.sh" pad -i pdfwrite
PART=prayer TIMES=6 bash "$TOOLS/go.sh" pad killedlog
