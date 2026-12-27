. "$TOOLS/mac/mac.sh"
echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const r = await api("shuruh_info", { matn: 194 }).then((x) => "books " + x.books.length, (e) => "FAILED " + (e?.message || e)); return JSON.stringify({ err: S.shr?.err, mode: S.shr?.mode, info: !!S.shr?.info, r, main: document.querySelector("main")?.innerText.slice(0, 200) })' | page
shot tool; curl -s -m 20 -o /dev/null -w "library %{http_code} %{time_total}\n" https://khizanalibrary.org/; date -u +%T
