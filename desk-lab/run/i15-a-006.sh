# (with the copy of b-003) What an iPhone saves and adds: a folder of books, a book as PDF, 650 pages, volumes as text, the results, the sources (6)
until [ -f "$DESK/out/b-003/exit.txt" ]; do sleep 1; done
export STEPS=$TOOLS/ios/steps; export TOOLS=$TOOLS/ios OUT; uptime
bash "$TOOLS/go.sh" phone saves
