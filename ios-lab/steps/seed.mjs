// Books in the library, some pinned, some read: what the widgets show. Then what Khizana handed over to them.
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const REL = '/tmp/lab/rel/widget-lab';
const B = [['القرآن الكريم', '', 3442], ['كفاية الأصول', 'الآخوند الخراساني', 194], ['فرائد الأصول', 'الشيخ مرتضى الأنصاري', 1529], ['وسائل الشيعة', 'الحر العاملي', 169], ['نهج البلاغة', 'الشريف الرضي', 204], ['غرر الأصول', '', 8991], ['المكاسب', 'الشيخ مرتضى الأنصاري', 193], ['معارج الأفهام إلى علم الكلام في شرح تجريد الاعتقاد وبيان مذاهب المتكلمين', 'الشيخ علي بن حسين الموسوي', 0], ['رسالة في الطهارة', 'السيد محمد باقر الصدر', 0]];
const API = `const api = (cmd, args = {}) => window.__TAURI__.core.invoke('api', { cmd, args });`;
export default (d) => [
  ['opens', async () => { await d.open(); await d.place(); await past(d); await d.shot('home'); }],
  ['books', async () => {
    const data = d.sim('get_app_container', '$', 'org.khizanalibrary.app', 'data').trim(), dir = path.join(data, 'tmp/seed');
    fs.mkdirSync(dir, { recursive: true });
    if (await d.js(`${API} return (await api('books')).length`)) return 'there already';
    for (const [i, [t, a, n]] of B.entries()) {
      const f = path.join(dir, `b${i}.txt`);
      fs.writeFileSync(f, Array.from({ length: i ? 12 : 604 }, (_, p) => `ص ${p + 1}\nبسم الله الرحمن الرحيم. الحمد لله رب العالمين، نص الصفحة ${p + 1} من الكتاب.\n`).join('\n'));
      const cover = n ? { image: 'data:image/jpeg;base64,' + fs.readFileSync(`${REL}/covers/${n}.jpg`).toString('base64') } : null;
      await d.js(`${API} return JSON.stringify(await api('add_book', ${JSON.stringify({ book: { title: t, authors: a ? [a] : [], editors: [], category: 'الفقه', also: [], publisher: null, year: null, edition: null, remarks: null, cover }, paths: [f] })}))`);
    }
    return d.js(`${API} const ids = (await api('books')).map((b) => [b.id, b.title]);
      for (const [id] of ids.slice(3).concat(ids.slice(0, 1))) await api('pin', { kind: 'book', ref: String(id), id, on: true });
      for (const i of [2, 7, 1]) { await api('set_position', { book: ids[i][0], part: 0, idx: 3 + i }); await new Promise((r) => setTimeout(r, 1100)); }
      return JSON.stringify(await api('widget_books'))`);
  }],
  ['handed over', async () => {
    await d.open(); await past(d); await nap(14000); await d.shot('with-books');
    const g = d.sim('get_app_container', '$', 'org.khizanalibrary.app', 'groups').trim(); console.log(g);
    const dir = g.split(/\s+/).filter((x) => x.startsWith('/')).map((x) => path.join(x, 'widgets')).find((x) => fs.existsSync(x));
    return dir ? [dir, fs.readdirSync(dir), fs.readFileSync(path.join(dir, 'state.json'), 'utf8').slice(0, 900)] : 'NOTHING';
  }],
];
