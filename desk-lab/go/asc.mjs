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

// the pictures of the Mac's page, and the kinds
const attempt = async (what, f) => { try { show(what, await f()); } catch (e) { console.log(`${what}: ${String(e.message).slice(0, 700)}`); } };
const INFO = 'fe6d0943-a7d3-452e-b4b6-0b7a505bf8ca';
await attempt('its kinds', async () => {
  await ask(`/v1/appInfos/${INFO}`, 'PATCH', { data: { type: 'appInfos', id: INFO, relationships: { primaryCategory: { data: { type: 'appCategories', id: 'BOOKS' } }, secondaryCategory: { data: { type: 'appCategories', id: 'REFERENCE' } } } } });
  const r = (await ask(`/v1/appInfos/${INFO}?include=primaryCategory,secondaryCategory`)).data.relationships; return { first: r.primaryCategory?.data?.id || null, second: r.secondaryCategory?.data?.id || null };
});
const PAGE = '05dc49c6-aaa4-4766-b34f-92ad268e8644';
const nap = (ms) => new Promise((r) => { setTimeout(r, ms); });
await attempt('the pictures', async () => {
  const dir = new URL('../files/mac-pictures/', import.meta.url), files = readdirSync(dir).filter((f) => f.endsWith('.png')).sort();
  const sets = (await ask(`/v1/appStoreVersionLocalizations/${PAGE}/appScreenshotSets`)).data;
  let set = sets.find((s) => s.attributes.screenshotDisplayType === 'APP_DESKTOP');
  set ||= (await ask('/v1/appScreenshotSets', 'POST', { data: { type: 'appScreenshotSets', attributes: { screenshotDisplayType: 'APP_DESKTOP' }, relationships: { appStoreVersionLocalization: { data: { type: 'appStoreVersionLocalizations', id: PAGE } } } } })).data;
  // (what stood there from an earlier time goes)
  for (const p of (await ask(`/v1/appScreenshotSets/${set.id}/appScreenshots?limit=50`)).data) await ask(`/v1/appScreenshots/${p.id}`, 'DELETE');
  const ids = [];
  for (const f of files) {
    const b = readFileSync(new URL(f, dir));
    const p = (await ask('/v1/appScreenshots', 'POST', { data: { type: 'appScreenshots', attributes: { fileName: f, fileSize: b.length }, relationships: { appScreenshotSet: { data: { type: 'appScreenshotSets', id: set.id } } } } })).data;
    for (const o of p.attributes.uploadOperations) {
      const r = await fetch(o.url, { method: o.method, headers: Object.fromEntries(o.requestHeaders.map((h) => [h.name, h.value])), body: b.subarray(o.offset, o.offset + o.length) });
      if (!r.ok) throw new Error(`${f}: ${r.status}`);
    }
    await ask(`/v1/appScreenshots/${p.id}`, 'PATCH', { data: { type: 'appScreenshots', id: p.id, attributes: { uploaded: true, sourceFileChecksum: createHash('md5').update(b).digest('hex') } } });
    ids.push(p.id);
  }
  await ask(`/v1/appScreenshotSets/${set.id}/relationships/appScreenshots`, 'PATCH', { data: ids.map((id) => ({ type: 'appScreenshots', id })) });
  let at; for (let i = 0; i < 40; i++) { at = (await ask(`/v1/appScreenshotSets/${set.id}/appScreenshots?limit=50`)).data; if (at.every((p) => ['COMPLETE', 'FAILED'].includes(p.attributes.assetDeliveryState?.state))) break; await nap(5000); }
  return at.map((p) => `${p.attributes.fileName} ${p.attributes.assetDeliveryState?.state} ${p.attributes.imageAsset?.width}x${p.attributes.imageAsset?.height} ${(p.attributes.assetDeliveryState?.errors || []).map((e) => e.code + ' ' + e.description).join(' | ')}`);
});
