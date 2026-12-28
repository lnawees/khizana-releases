// App Store Connect, asked for Khizana's record. The log is public: what is private of a person (names, addresses, telephones)
// is never written here, only whether it is there.
import { createPrivateKey, sign } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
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

// Only looked at: which copies for the Mac are there (did number 2, whose sending was stopped, arrive?)
const tell = async (what, f) => { try { show(what, await f()); } catch (e) { console.log(`${what}: ${String(e.message).slice(0, 500)}`); } };
await tell('the Mac copies', async () => (await ask(`/v1/builds?filter[app]=${APP}&filter[preReleaseVersion.platform]=MAC_OS&limit=10`)).data.map((b) => [b.attributes.version, b.attributes.processingState, b.attributes.uploadedDate, b.attributes.usesNonExemptEncryption]));
await tell('what is being sent', async () => (await ask(`/v1/apps/${APP}/buildUploads?limit=10&sort=-uploadedDate`)).data.map((b) => [b.attributes.platform, b.attributes.cfBundleShortVersionString, b.attributes.cfBundleVersion, b.attributes.state?.state, b.attributes.createdDate]));
