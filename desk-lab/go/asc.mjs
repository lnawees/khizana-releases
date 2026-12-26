// App Store Connect, asked for Khizana's record. The log is public: what is private of a person (names, addresses, telephones)
// is never written here, only whether it is there.
import { createSign, createPrivateKey, sign } from 'node:crypto';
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

// the Mac's own place in the same record: its version made once, let out by hand after Apple's yes
const now = async () => (await ask(`/v1/apps/${APP}/appStoreVersions?fields[appStoreVersions]=platform,versionString,appVersionState,releaseType,createdDate`)).data;
let all = await now();
if (!all.some((v) => v.attributes.platform === 'MAC_OS')) {
  const made = await ask('/v1/appStoreVersions', 'POST', { data: { type: 'appStoreVersions', attributes: { platform: 'MAC_OS', versionString: '1.1.0', releaseType: 'MANUAL' }, relationships: { app: { data: { type: 'apps', id: APP } } } } });
  show('made', { id: made.data.id, ...made.data.attributes });
  all = await now();
}
show('versions', all.map((v) => ({ id: v.id, ...v.attributes })));
const mac = all.find((v) => v.attributes.platform === 'MAC_OS');
if (mac) show('its page', (await ask(`/v1/appStoreVersions/${mac.id}/appStoreVersionLocalizations`)).data.map((l) => ({ id: l.id, ...l.attributes })));
