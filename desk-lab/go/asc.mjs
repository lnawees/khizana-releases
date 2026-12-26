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

// what the shared record holds and lacks, the Mac's page written, and the copies sent
const attempt = async (what, f) => { try { show(what, await f()); } catch (e) { console.log(`${what}: ${String(e.message).slice(0, 700)}`); } };
const MAC = 'b2dc842b-a8f4-425e-a7f1-bfe5c5241bc2', PAGE = '05dc49c6-aaa4-4766-b34f-92ad268e8644', IOS = '9dfd4f36-0037-4908-8c3b-e62b72c12d02';
const P = JSON.parse(readFileSync(new URL('../files/mac-page.json', import.meta.url), 'utf8'));
await attempt('the Mac page written', async () => {
  const { notes, ...attributes } = P, r = await ask(`/v1/appStoreVersionLocalizations/${PAGE}`, 'PATCH', { data: { type: 'appStoreVersionLocalizations', id: PAGE, attributes } });
  return Object.fromEntries(Object.entries(r.data.attributes).map(([k, v]) => [k, typeof v === 'string' ? `${v.length} letters, ${v.slice(0, 40)}` : v]));
});
await attempt('the Mac version', async () => (await ask(`/v1/appStoreVersions/${MAC}`, 'PATCH', { data: { type: 'appStoreVersions', id: MAC, attributes: { copyright: '2026 KhizanaLibrary' } } })).data.attributes);
await attempt('the iOS version', async () => (await ask(`/v1/appStoreVersions/${IOS}`)).data.attributes);
await attempt('the iOS page', async () => (await ask(`/v1/appStoreVersions/${IOS}/appStoreVersionLocalizations`)).data.map((l) => Object.fromEntries(Object.entries(l.attributes).map(([k, v]) => [k, typeof v === 'string' ? `${v.length} letters` : v]))));
await attempt('the app', async () => { const a = (await ask(`/v1/apps/${APP}`)).data.attributes; return { name: a.name, primaryLocale: a.primaryLocale, contentRightsDeclaration: a.contentRightsDeclaration, isOrEverWasMadeForKids: a.isOrEverWasMadeForKids }; });
await attempt('its common part', async () => {
  const infos = (await ask(`/v1/apps/${APP}/appInfos?include=primaryCategory,secondaryCategory`)).data, out = [];
  for (const i of infos) {
    const loc = (await ask(`/v1/appInfos/${i.id}/appInfoLocalizations`)).data.map((l) => l.attributes);
    let age = null; try { age = (await ask(`/v1/appInfos/${i.id}/ageRatingDeclaration`)).data?.attributes; } catch (e) { age = String(e.message).slice(0, 200); }
    out.push({ id: i.id, state: i.attributes.state, rating: i.attributes.appStoreAgeRating, first: i.relationships.primaryCategory?.data?.id, second: i.relationships.secondaryCategory?.data?.id, loc, answered: age && typeof age === 'object' ? Object.entries(age).filter(([, v]) => v !== null).length + ' of ' + Object.keys(age).length : age });
  }
  return out;
});
// (whether the reviewers' contact is there, never who)
for (const [n, v] of [['Mac', MAC], ['iOS', IOS]]) await attempt(`the reviewers' contact, ${n}`, async () => { const d = (await ask(`/v1/appStoreVersions/${v}/appStoreReviewDetail`)).data; return d ? { id: d.id, ...Object.fromEntries(Object.entries(d.attributes).map(([k, x]) => [k, typeof x === 'string' ? (x ? 'there' : 'empty') : x])) } : 'none'; });
await attempt('price and places', async () => { const out = {}; try { out.price = !!(await ask(`/v1/apps/${APP}/appPriceSchedule`)).data; } catch (e) { out.price = String(e.message).slice(0, 120); } try { out.places = (await ask(`/v2/appAvailabilities/${APP}`)).data?.attributes; } catch (e) { out.places = String(e.message).slice(0, 160); } return out; });
await attempt('the copies sent', async () => { const r = await ask(`/v1/builds?filter[app]=${APP}&sort=-uploadedDate&limit=8&include=preReleaseVersion,buildBetaDetail`); const by = Object.fromEntries((r.included || []).map((x) => [`${x.type}/${x.id}`, x.attributes])); return r.data.map((b) => { const p = by[`preReleaseVersions/${b.relationships.preReleaseVersion?.data?.id}`], t = by[`buildBetaDetails/${b.relationships.buildBetaDetail?.data?.id}`]; return { id: b.id, n: b.attributes.version, of: p && `${p.platform} ${p.version}`, state: b.attributes.processingState, asked: b.attributes.usesNonExemptEncryption, at: b.attributes.uploadedDate, inside: t?.internalBuildState, min: b.attributes.minOsVersion || b.attributes.computedMinMacOsVersion }; }); });
