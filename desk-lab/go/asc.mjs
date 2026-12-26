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

// how the copy just sent stands
const attempt = async (what, f) => { try { show(what, await f()); } catch (e) { console.log(`${what}: ${String(e.message).slice(0, 700)}`); } };
await attempt('the copies sent', async () => { const r = await ask(`/v1/builds?filter[app]=${APP}&sort=-uploadedDate&limit=8&include=preReleaseVersion,buildBetaDetail`); const by = Object.fromEntries((r.included || []).map((x) => [`${x.type}/${x.id}`, x.attributes])); return r.data.map((b) => { const p = by[`preReleaseVersions/${b.relationships.preReleaseVersion?.data?.id}`], t = by[`buildBetaDetails/${b.relationships.buildBetaDetail?.data?.id}`]; return { id: b.id, n: b.attributes.version, of: p && `${p.platform} ${p.version}`, state: b.attributes.processingState, asked: b.attributes.usesNonExemptEncryption, at: b.attributes.uploadedDate, inside: t?.internalBuildState, min: b.attributes.minOsVersion || b.attributes.computedMinMacOsVersion }; }); });
