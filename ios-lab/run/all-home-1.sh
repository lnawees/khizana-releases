for i in $(seq 330); do [ -f /tmp/lab/out/app-1/exit.txt ] && [ -f /tmp/lab/out/finger-1/exit.txt ] && break; sleep 5; done
pkill -f "bin/walk-1/"; pkill -f "bin/go-1/"; pkill -f "go.mjs"; sleep 2
bash "$TOOLS/go.sh" phone -i seed
bash "$TOOLS/icons.sh" phone "adiya:medium read:medium pins:medium|adiya:small read:small search:medium app|adiya:large search:medium|pins:large"
bash "$TOOLS/go.sh" phone pages press
