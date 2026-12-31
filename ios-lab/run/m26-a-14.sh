# the iPhone, with the page's files as they are now
curl -s -m 5 http://127.0.0.1:8100/status | head -c 200; echo
K=phone ONLY="^(books|tools)$" bash "$KZ/tools/ios-try/run.sh" moves
K=phone ONLY="^(book|reader|night)$" bash "$KZ/tools/ios-try/run.sh" moves
K=phone ONLY="^(report|thanks|newtab)$" bash "$KZ/tools/ios-try/run.sh" moves
