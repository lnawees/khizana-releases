// App Store Connect: the iPhone's and iPad's version of Khizana (1.1.1) filled as the Mac's is, all but its pictures and its copy. Nothing is
// sent to Apple's review. The log is public: what is private of a person (names, addresses, telephones) is never written here, only whether it
// is there.
import { createPrivateKey, sign } from 'node:crypto';
import { readFileSync } from 'node:fs';

const KID = 'T7VBHWK5D6', ISS = 'a72b9606-4145-4b98-a878-45ea0e709675', APP = '6852458264', MAC = 'b2dc842b-a8f4-425e-a7f1-bfe5c5241bc2';
const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');
const token = () => {
  const now = Math.floor(Date.now() / 1000), body = `${b64({ alg: 'ES256', kid: KID, typ: 'JWT' })}.${b64({ iss: ISS, iat: now, exp: now + 900, aud: 'appstoreconnect-v1' })}`;
  return `${body}.${sign('sha256', Buffer.from(body), { key: createPrivateKey(process.env.KEY.replace(/\r/g, '')), dsaEncoding: 'ieee-p1363' }).toString('base64url')}`;
};
async function ask(path, method = 'GET', data) {
  const r = await fetch(path.startsWith('http') ? path : `https://api.appstoreconnect.apple.com${path}`, { method, headers: { Authorization: `Bearer ${token()}`, ...(data ? { 'Content-Type': 'application/json' } : {}) }, body: data && JSON.stringify(data) });
  const t = await r.text(), j = t ? JSON.parse(t) : {};
  if (!r.ok) throw new Error(`${method} ${path}: ${r.status} ${(j.errors || []).map((e) => `${e.code}: ${e.title} ${e.detail || ''}`).join(' | ')}`);
  return j;
}
const show = (what, v) => console.log(`${what}:`, typeof v === 'string' ? v : JSON.stringify(v, null, 1));
const attempt = async (what, f) => { try { const v = await f(); show(what, v); return v; } catch (e) { console.log(`${what}: ${String(e.message).slice(0, 900)}`); return null; } };

const SWITCH = 'has a switch, «ساعدنا في تطوير خزانة», for sharing how the app is used (nothing is sent before «متابعة» is pressed, and the switch stands in the settings too)';
const NOTES = `Khizana Library is a free library of Arabic books (mainly Islamic studies) with research tools. The interface is in Arabic and reads from right to left. No account, no payment and no sign-in: every part is open from the first start.

How to try it: the first screen asks for a name, which may be left empty, and ${SWITCH}. Khizana then offers bundles of books, which can be passed over. On the home page tap «كل الكتب» at the top («تصفّح كل الكتب» on an iPad), choose any book, then «تصفّح الكتاب» to read it at once or «نزّل الكتاب» to keep it on the device. The search box at the top finds a title, an author or a phrase inside the books. A long press on the text of a page copies it, highlights it or adds a note. «الأدوات العلمية» holds the research tools: the Quran with its readings and commentaries, the dictionaries, the prayers, and «المطبعة», which lays out a Word or PDF file as a book. «إضافة كتاب» adds the reader's own files (PDF, Word, EPUB), which stay on the device.

Books and search results are saved as PDF where the reader chooses, in the system's own window. Books being downloaded go on while the app is out of sight. The Home Screen widgets open the prayers, the last book read, the pinned books and the search. Notifications tell of a finished download and of news of the library. The camera is used only when the reader photographs a cover for a book of their own. Links that begin with https://khizanalibrary.org/book/ open a book in the app.`;
const TEXT = readFileSync(new URL('../asc/description-ios.txt', import.meta.url), 'utf8').trim();
const told = (a) => ({ first: !!a.contactFirstName, last: !!a.contactLastName, phone: !!a.contactPhone, mail: !!a.contactEmail, account: a.demoAccountRequired, notes: (a.notes || '').length });

const versions = (await ask(`/v1/apps/${APP}/appStoreVersions?filter[platform]=IOS&limit=10`)).data;
show('the iPhone\'s versions', versions.map((v) => `${v.id} ${v.attributes.versionString} ${v.attributes.appVersionState || v.attributes.appStoreState} ${v.attributes.releaseType}`));
const V = versions.find((v) => ['PREPARE_FOR_SUBMISSION'].includes(v.attributes.appVersionState || v.attributes.appStoreState)); if (!V) { console.log('no version being prepared'); process.exit(1); }
const mac = (await ask(`/v1/appStoreVersions/${MAC}`)).data.attributes;
await attempt('its number, copyright and release by hand', async () => { await ask(`/v1/appStoreVersions/${V.id}`, 'PATCH', { data: { type: 'appStoreVersions', id: V.id, attributes: { versionString: '1.1.1', copyright: mac.copyright, releaseType: 'MANUAL' } } });
  const a = (await ask(`/v1/appStoreVersions/${V.id}`)).data.attributes; return { version: a.versionString, release: a.releaseType, 'the same copyright as the Mac\'s': a.copyright === mac.copyright, copyright: a.copyright, state: a.appVersionState || a.appStoreState }; });
await attempt('its page', async () => {
  const [m] = (await ask(`/v1/appStoreVersions/${MAC}/appStoreVersionLocalizations`)).data, l = (await ask(`/v1/appStoreVersions/${V.id}/appStoreVersionLocalizations`)).data;
  const attributes = { description: TEXT, keywords: m.attributes.keywords, supportUrl: m.attributes.supportUrl, marketingUrl: m.attributes.marketingUrl };
  const had = l.find((x) => x.attributes.locale === m.attributes.locale);
  const id = had ? had.id : (await ask('/v1/appStoreVersionLocalizations', 'POST', { data: { type: 'appStoreVersionLocalizations', attributes: { locale: m.attributes.locale, ...attributes }, relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: V.id } } } } })).data.id;
  if (had) await ask(`/v1/appStoreVersionLocalizations/${id}`, 'PATCH', { data: { type: 'appStoreVersionLocalizations', id, attributes } });
  const a = (await ask(`/v1/appStoreVersionLocalizations/${id}`)).data.attributes, sets = (await ask(`/v1/appStoreVersionLocalizations/${id}/appScreenshotSets`)).data;
  return { id, languages: l.map((x) => x.attributes.locale), locale: a.locale, 'his text, word for word': a.description === TEXT, letters: a.description.length, keywords: a.keywords, support: a.supportUrl, marketing: a.marketingUrl, promotional: a.promotionalText || null, pictures: sets.map((s) => s.attributes.screenshotDisplayType), 'the Mac\'s text': m.attributes.description.length };
});
await attempt('for the reviewers', async () => {
  const from = (await ask(`/v1/appStoreVersions/${MAC}/appStoreReviewDetail`)).data.attributes, had = (await ask(`/v1/appStoreVersions/${V.id}/appStoreReviewDetail`).catch(() => ({}))).data;
  const attributes = { contactFirstName: from.contactFirstName, contactLastName: from.contactLastName, contactPhone: from.contactPhone, contactEmail: from.contactEmail, demoAccountRequired: false, notes: NOTES };
  const r = (had ? await ask(`/v1/appStoreReviewDetails/${had.id}`, 'PATCH', { data: { type: 'appStoreReviewDetails', id: had.id, attributes } })
    : await ask('/v1/appStoreReviewDetails', 'POST', { data: { type: 'appStoreReviewDetails', attributes, relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: V.id } } } } })).data.attributes;
  return { before: had ? told(had.attributes) : 'nothing', now: told(r), 'the same contact as the Mac\'s': ['contactFirstName', 'contactLastName', 'contactPhone', 'contactEmail'].every((k) => r[k] === from[k] && r[k]) };
});
await attempt('the Mac\'s notes, with the switch of the first screen', async () => {
  const d = (await ask(`/v1/appStoreVersions/${MAC}/appStoreReviewDetail`)).data, old = 'the first start asks for a name, which may be left empty, and offers bundles of books, which can be passed over.';
  if (d.attributes.notes.includes(SWITCH)) return told(d.attributes); if (!d.attributes.notes.includes(old)) return 'not as they were';
  return told((await ask(`/v1/appStoreReviewDetails/${d.id}`, 'PATCH', { data: { type: 'appStoreReviewDetails', id: d.id, attributes: { notes: d.attributes.notes.replace(old, `the first screen asks for a name, which may be left empty, and ${SWITCH}. Khizana then offers bundles of books, which can be passed over.`) } } })).data.attributes);
});
await attempt('the iPhone\'s copies there', async () => (await ask(`/v1/builds?filter[app]=${APP}&filter[preReleaseVersion.platform]=IOS&sort=-uploadedDate&limit=4`)).data.map((b) => [b.attributes.version, b.attributes.processingState, b.attributes.usesNonExemptEncryption, b.attributes.expired].join(' ')));
await attempt('reviews that are open', async () => (await ask(`/v1/reviewSubmissions?filter[app]=${APP}&limit=10`)).data.map((r) => `${r.id} ${r.attributes.platform} ${r.attributes.state}`));
