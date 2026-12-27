# iPadOS 16.4 on its side: «كتبي» and «الكتب» gone back to stood empty for 0.15 to 0.25 s, upright they do not. Is it the sheet behind the page (.app::before,
# fixed, z-index -1), which makes all the rest of the page a layer of its own?
unset WAYS PLACES
bash "$TOOLS/go.sh" pad -i side
export PLACES="mine all" WAYS='{"asis":"","ground":"body.has-rail:not(.phone) .app::before { content: none !important } body.has-rail:not(.phone) { background: var(--bg) !important }"}'
bash "$TOOLS/go.sh" pad late
unset WAYS PLACES
bash "$TOOLS/go.sh" pad up
uptime
