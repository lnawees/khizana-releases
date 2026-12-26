// App Store Connect, asked for Khizana's record. The log is public: what is private of a person (names, addresses, telephones)
// is never written here, only whether it is there.
import { createPrivateKey, sign } from 'node:crypto';
import { readFileSync } from 'node:fs';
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

// the common part (shared with the iPhone's): which kinds a Mac's app may have, the line under the name, the privacy page's address
const attempt = async (what, f) => { try { show(what, await f()); } catch (e) { console.log(`${what}: ${String(e.message).slice(0, 700)}`); } };
const INFO = 'fe6d0943-a7d3-452e-b4b6-0b7a505bf8ca';
await attempt('kinds for a Mac', async () => (await ask('/v1/appCategories?filter[platforms]=MAC_OS&limit=200')).data.map((c) => c.id).join(' '));
await attempt('kinds for an iPhone', async () => (await ask('/v1/appCategories?filter[platforms]=IOS&limit=200')).data.map((c) => c.id).join(' '));
await attempt('the line under the name, and the privacy page', async () => {
  const l = (await ask(`/v1/appInfos/${INFO}/appInfoLocalizations`)).data, ar = l.find((x) => /^ar/.test(x.attributes.locale));
  console.log('there:', JSON.stringify(l.map((x) => x.attributes)));
  return (await ask(`/v1/appInfoLocalizations/${ar.id}`, 'PATCH', { data: { type: 'appInfoLocalizations', id: ar.id, attributes: { subtitle: 'آلاف الكتب بين يديك', privacyPolicyUrl: 'https://khizanalibrary.org/privacy' } } })).data.attributes;
});
await attempt('its kinds now', async () => { const r = (await ask(`/v1/appInfos/${INFO}?include=primaryCategory,secondaryCategory`)).data.relationships; return { first: r.primaryCategory?.data?.id || null, second: r.secondaryCategory?.data?.id || null }; });
