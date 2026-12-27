# a book come back to, twice over, its page at 105% as the walk by chance left it, then at 100%
bash "$TOOLS/go.sh" pad up comeback
bash "$TOOLS/peek.sh" pad "const { setPage } = await import('/js/pagezoom.js'); const { S } = await import('/js/state.js'); S.pageZoom = 1; localStorage.setItem('khizana.pagezoom', '1'); return S.pageZoom"
bash "$TOOLS/go.sh" pad comeback
uptime
