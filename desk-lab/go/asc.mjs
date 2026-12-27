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

// what is still to be answered, as it stands (nothing is changed): the age questions, the books' rights, the price, the countries, the reviewers' contact
const attempt = async (what, f) => { try { show(what, await f()); } catch (e) { console.log(`${what}: ${String(e.message).slice(0, 700)}`); } };
const INFO = 'fe6d0943-a7d3-452e-b4b6-0b7a505bf8ca', MAC = 'b2dc842b-a8f4-425e-a7f1-bfe5c5241bc2', IOS = '9dfd4f36-0037-4908-8c3b-e62b72c12d02';
await attempt('the age questions', async () => (await ask(`/v1/appInfos/${INFO}/ageRatingDeclaration`)).data);
await attempt('the record', async () => (await ask(`/v1/apps/${APP}`)).data.attributes);
await attempt('its rating', async () => (await ask(`/v1/appInfos/${INFO}`)).data.attributes);
await attempt('the price', async () => { const r = await ask(`/v1/apps/${APP}/appPriceSchedule?include=baseTerritory,manualPrices`); return { base: r.data.relationships?.baseTerritory?.data || null, prices: (r.included || []).filter((x) => x.type === 'appPrices').length }; });
await attempt('the countries', async () => { const r = await ask(`/v1/apps/${APP}/appAvailabilityV2`); const t = await ask(`/v2/appAvailabilities/${r.data.id}/territoryAvailabilities?limit=200`); return { new: r.data.attributes, on: t.data.filter((x) => x.attributes.available).length, of: t.data.length, states: [...new Set(t.data.flatMap((x) => x.attributes.contentStatuses || []))] }; });
await attempt('all countries', async () => (await ask('/v1/territories?limit=200')).data.length);
for (const [n, v] of [['the Mac', MAC], ['the iPhone', IOS]]) await attempt(`${n}: the reviewers' contact`, async () => { const d = (await ask(`/v1/appStoreVersions/${v}/appStoreReviewDetail`)).data; const a = d?.attributes || {}; return { first: !!a.contactFirstName, last: !!a.contactLastName, phone: !!a.contactPhone, mail: !!a.contactEmail, account: a.demoAccountRequired, notes: (a.notes || '').length }; });
