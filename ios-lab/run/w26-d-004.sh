q() { curl -s -m 20 -X POST "http://127.0.0.1:9200/eval?d=phone&t=9000" --data-binary "$1"; echo; }
q "const { S } = await import('/js/state.js'); return [S.version, S.test, localStorage.getItem('khizana.newsNoted'), localStorage.getItem('khizana.newsRead'), localStorage.getItem('khizana.newsPlanned')]"
q "const n = JSON.parse(localStorage.getItem('khizana.news')); return [n.items, n.upcoming, n.added?.length]"
q "return performance.getEntriesByType('navigation').map((e) => [e.name, e.type])"
