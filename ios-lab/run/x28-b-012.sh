# iOS 26.5: a page come back to far down stands for a blink without its head and its search bar (layers of their own that hold themselves in sight, «sticky»).
# Two ways for the first moments: held to the glass (fixed, its room kept), or an animation that moves nothing. Then pages opened from far down, filmed as they are.
export WAYS='{"landfix":"html.kzland :is(.hrow, .hm-ccards) { overflow-x: hidden !important; } html.kzland .app > header.top { position: fixed !important; top: 0; left: 0; right: 0; } html.kzland .app { padding-top: 56px !important; } html.kzland .nfind.sticky { position: fixed !important; top: 56px; left: 0; right: 0; margin: 0 !important; } html.kzland main.page.netphone { padding-top: 74px !important; }","landanim":"@keyframes kzhere { from { transform: translateY(0px); } to { transform: translateY(0.02px); } } html.kzland .app > header.top, html.kzland .nfind.sticky { animation: kzhere .45s linear; }"}'
PLACES="mine all" bash "$TOOLS/go.sh" phone late
TIMES=1 PART='Khizana|a tool from|then a book|as it was' bash "$TOOLS/go.sh" phone opening
uptime
