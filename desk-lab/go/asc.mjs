// App Store Connect, asked for Khizana's record. The log is public: what is private of a person (names, addresses, telephones)
// is never written here, only whether it is there.
import { createPrivateKey, sign } from 'node:crypto';



const KID = 'T7VBHWK5D6', ISS = 'a72b9606-4145-4b98-a878-45ea0e709675', APP = '6852458264';
const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');
const token = () => {
  const now = Math.floor(Date.now() / 1000), body = `${b64({ alg: 'ES256', kid: KID, typ: 'JWT' })}.${b64({ iss: ISS, iat: now, exp: now + 900, aud: 'appstoreconnect-v1' })}`;
  return `${body}.${sign('sha256', Buffer.from(body), { key: createPrivateKey(process.env.KEY.replace(/\r/g, '')), dsaEncoding: 'ieee-p1363' }).toString('base64url')}`;
};
export async function ask(path, method = 'GET', data) {
  const r = await fetch(path.startsWith('http') ? path : `https://api.appstoreconnect.apple.com${path}`, { method, headers: { Authorization: `Bearer ${token()}`, ...(data ? { 'Content-Type': 'application/json' } : {}) }, body: data && JSON.stringify(data) });
  const t = await r.text(), j = t ? JSON.parse(t) : {};
  if (!r.ok) throw new Error(`${method} ${path}: ${r.status} ${(j.errors || []).map((e) => `${e.code}: ${e.title} ${e.detail || ''}`).join(' | ')}`);
  return j;
}
const show = (what, v) => console.log(`${what}:`, typeof v === 'string' ? v : JSON.stringify(v, null, 1));

// the notes for Apple's reviewers on the Mac's page. Who they may call is typed by Ali himself: here it is only said whether it is there
const attempt = async (what, f) => { try { show(what, await f()); } catch (e) { console.log(`${what}: ${String(e.message).slice(0, 900)}`); } };
const VERSION = 'b2dc842b-a8f4-425e-a7f1-bfe5c5241bc2', NOTES = "Khizana Library is a free library of Arabic books (mainly Islamic studies) with research tools. The interface is in Arabic and reads from right to left. No account, no payment and no sign-in: every part is open from the first start.\n\nHow to try it: the first start asks for a name, which may be left empty, and offers bundles of books, which can be passed over. On the home page press «تصفّح كل الكتب» in the search box, choose any book, then «تصفّح الكتاب» to read it at once or «نزّل الكتاب» to keep it on the Mac. The search box finds a title, an author or a phrase inside the books. Select text on a page to copy, highlight or annotate it. «الأدوات العلمية» at the side holds the research tools: the Quran with its readings and commentaries, the dictionaries, the prayers, and «المطبعة», which lays out a Word or PDF file as a book. «إضافة كتاب» adds the reader's own files, which stay on their Mac.\n\nClosing the window leaves Khizana running, so that books being downloaded go on; its Dock icon brings the window back, and ⌘Q ends it. Books are saved as PDF, or printed, with the system's own printing (com.apple.security.print). Files are read and saved only where the reader chooses in the system's own panels (files.user-selected.read-write). Notifications tell of a finished download and of news of the library. Links that begin with khizana:// or https://khizanalibrary.org/book/ open a book in it.";
const told = (a) => ({ first: !!a.contactFirstName, last: !!a.contactLastName, phone: !!a.contactPhone, mail: !!a.contactEmail, account: a.demoAccountRequired, notes: (a.notes || '').length });
await attempt('for the reviewers', async () => {
  const had = (await ask(`/v1/appStoreVersions/${VERSION}/appStoreReviewDetail`).catch(() => ({}))).data;
  const attributes = { notes: NOTES, demoAccountRequired: false };
  const r = had ? await ask(`/v1/appStoreReviewDetails/${had.id}`, 'PATCH', { data: { type: 'appStoreReviewDetails', id: had.id, attributes } })
    : await ask('/v1/appStoreReviewDetails', 'POST', { data: { type: 'appStoreReviewDetails', attributes, relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: VERSION } } } } });
  return { before: had ? told(had.attributes) : 'nothing', now: told(r.data.attributes) };
});
