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

const app = await ask(`/v1/apps/${APP}?include=appInfos,appStoreVersions&fields[apps]=name,bundleId,sku,primaryLocale,contentRightsDeclaration,appInfos,appStoreVersions&fields[appStoreVersions]=platform,versionString,appVersionState,releaseType,createdDate`);
show('app', app.data.attributes);
show('parts', (app.included || []).map((x) => ({ type: x.type, id: x.id, ...x.attributes })));
const builds = await ask(`/v1/builds?filter[app]=${APP}&limit=20&sort=-uploadedDate&include=preReleaseVersion&fields[builds]=version,uploadedDate,processingState,usesNonExemptEncryption,expired,preReleaseVersion&fields[preReleaseVersions]=version,platform`);
show('builds', builds.data.map((b) => ({ ...b.attributes, pre: (builds.included || []).find((i) => i.id === b.relationships?.preReleaseVersion?.data?.id)?.attributes })));
const groups = await ask(`/v1/betaGroups?filter[app]=${APP}&fields[betaGroups]=name,isInternalGroup,hasAccessToAllBuilds`);
show('groups', groups.data.map((g) => ({ id: g.id, ...g.attributes })));
