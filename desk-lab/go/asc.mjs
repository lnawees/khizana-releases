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

// what Apple still misses before the Mac's copy can be submitted: its own list, asked for by laying the version in a review that is
// not sent. Nothing is submitted (that would be `submitted: true`, which stands nowhere here), and all is put back as it was.
const attempt = async (what, f) => { try { show(what, await f()); return true; } catch (e) { console.log(`${what}: ${String(e.message).slice(0, 900)}`); return false; } };
const VERSION = 'b2dc842b-a8f4-425e-a7f1-bfe5c5241bc2', TRIAL = '0f12abe3-c74a-4c80-b8d7-9b00306ad087';
async function said(path, method, data) {
  const r = await fetch(`https://api.appstoreconnect.apple.com${path}`, { method, headers: { Authorization: `Bearer ${token()}`, 'Content-Type': 'application/json' }, body: JSON.stringify(data) }), t = await r.text(), j = t ? JSON.parse(t) : {};
  const out = [];
  for (const e of j.errors || []) {
    out.push(`${e.code}: ${e.title} ${e.detail || ''}`);
    for (const [where, l] of Object.entries(e.meta?.associatedErrors || {})) for (const x of l) out.push(`   ${where.replace(/[0-9a-f-]{30,}/g, '…')} | ${x.code} | ${x.title} ${x.detail || ''}`);
  }
  return { status: r.status, id: j.data?.id, state: j.data?.attributes?.state, errors: out };
}
await attempt('the version', async () => { const v = (await ask(`/v1/appStoreVersions/${VERSION}`)).data.attributes; return { version: v.versionString, state: v.appVersionState || v.appStoreState, release: v.releaseType, copyright: !!v.copyright }; });
const had = (await ask(`/v1/appStoreVersions/${VERSION}/build`).catch(() => ({}))).data;
show('its copy', had ? had.id : 'none');
await attempt('the copies for a Mac', async () => (await ask(`/v1/builds?filter[app]=${APP}&filter[preReleaseVersion.platform]=MAC_OS&limit=10`)).data.map((b) => [b.id, b.attributes.version, b.attributes.processingState, b.attributes.usesNonExemptEncryption, b.attributes.expired].join(' ')));
await attempt('reviews that are open', async () => (await ask(`/v1/reviewSubmissions?filter[app]=${APP}&filter[platform]=MAC_OS&limit=10`)).data.map((r) => `${r.id} ${r.attributes.state}`));
show('the trial copy laid in it', await said(`/v1/appStoreVersions/${VERSION}/relationships/build`, 'PATCH', { data: { type: 'builds', id: TRIAL } }));
let review = (await ask(`/v1/reviewSubmissions?filter[app]=${APP}&filter[platform]=MAC_OS&filter[state]=READY_FOR_REVIEW&limit=1`)).data[0]?.id;
if (!review) { const r = await said('/v1/reviewSubmissions', 'POST', { data: { type: 'reviewSubmissions', attributes: { platform: 'MAC_OS' }, relationships: { app: { data: { type: 'apps', id: APP } } } } }); show('a review, not sent', r); review = r.id; }
if (review) {
  const item = await said('/v1/reviewSubmissionItems', 'POST', { data: { type: 'reviewSubmissionItems', relationships: { reviewSubmission: { data: { type: 'reviewSubmissions', id: review } }, appStoreVersion: { data: { type: 'appStoreVersions', id: VERSION } } } } });
  show('what Apple says of the version', item);
  if (item.id) await attempt('taken out again', () => ask(`/v1/reviewSubmissionItems/${item.id}`, 'DELETE'));
}
show('the trial copy taken out', await said(`/v1/appStoreVersions/${VERSION}/relationships/build`, 'PATCH', { data: had ? { type: 'builds', id: had.id } : null }));
await attempt('reviews that are open', async () => (await ask(`/v1/reviewSubmissions?filter[app]=${APP}&filter[platform]=MAC_OS&limit=10`)).data.map((r) => `${r.id} ${r.attributes.state}`));
await attempt('the version', async () => { const v = (await ask(`/v1/appStoreVersions/${VERSION}`)).data.attributes; return { version: v.versionString, state: v.appVersionState || v.appStoreState }; });
