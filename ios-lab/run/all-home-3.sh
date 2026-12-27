# the new version over the old one, its widgets on the home screen, and a press on each
for i in $(seq 400); do [ -f /tmp/lab/out/app-2/exit.txt ] && [ -f /tmp/lab/out/finger-1/exit.txt ] && break; sleep 3; done
pkill -f "bin/walk-1/"; pkill -f "bin/go-1/"; pkill -f "bin/home-1/"; pkill -f "bin/pages-1/"; pkill -f "bin/names-1/"; pkill -f "bin/home-2/"; pkill -f "go.mjs"; sleep 2
bash "$TOOLS/go.sh" phone -i seed
bash "$TOOLS/icons.sh" phone "adiya:medium read:medium pins:medium|adiya:small read:small search:medium app|adiya:large search:medium|pins:large"
bash "$TOOLS/go.sh" phone pages press
