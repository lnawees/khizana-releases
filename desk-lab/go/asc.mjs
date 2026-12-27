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

// free, and in every country but mainland China (which asks a program of books for a Chinese publisher's licence): nothing is submitted
const attempt = async (what, f) => { try { show(what, await f()); } catch (e) { console.log(`${what}: ${String(e.message).slice(0, 900)}`); } };
const app = { data: { type: 'apps', id: APP } };
await attempt('the price', async () => {
  const free = (await ask(`/v1/apps/${APP}/appPricePoints?filter[territory]=USA&limit=200`)).data.find((x) => +x.attributes.customerPrice === 0);
  if (!free) throw new Error('no free price point');
  await ask('/v1/appPriceSchedules', 'POST', { data: { type: 'appPriceSchedules', relationships: { app, baseTerritory: { data: { type: 'territories', id: 'USA' } }, manualPrices: { data: [{ type: 'appPrices', id: '${free}' }] } } }, included: [{ type: 'appPrices', id: '${free}', attributes: { startDate: null }, relationships: { appPricePoint: { data: { type: 'appPricePoints', id: free.id } } } }] });
  const r = await ask(`/v1/apps/${APP}/appPriceSchedule?include=baseTerritory,manualPrices`);
  const m = await ask(`/v1/appPriceSchedules/${r.data.id}/manualPrices?include=appPricePoint,territory`);
  return { base: r.data.relationships.baseTerritory?.data?.id, price: (m.included || []).filter((x) => x.type === 'appPricePoints').map((x) => x.attributes.customerPrice) };
});
await attempt('the countries', async () => {
  const all = (await ask('/v1/territories?limit=200')).data.map((t) => t.id), one = (id) => `\${${id}}`;
  await ask('/v2/appAvailabilities', 'POST', { data: { type: 'appAvailabilities', attributes: { availableInNewTerritories: true }, relationships: { app, territoryAvailabilities: { data: all.map((id) => ({ type: 'territoryAvailabilities', id: one(id) })) } } }, included: all.map((id) => ({ type: 'territoryAvailabilities', id: one(id), attributes: { available: id !== 'CHN' }, relationships: { territory: { data: { type: 'territories', id } } } })) });
  const r = await ask(`/v1/apps/${APP}/appAvailabilityV2`), t = (await ask(`/v2/appAvailabilities/${r.data.id}/territoryAvailabilities?limit=200`)).data;
  return { new: r.data.attributes, on: t.filter((x) => x.attributes.available).length, of: t.length, states: Object.fromEntries([...new Set(t.flatMap((x) => x.attributes.contentStatuses || []))].map((k) => [k, t.filter((x) => (x.attributes.contentStatuses || []).includes(k)).length])) };
});
