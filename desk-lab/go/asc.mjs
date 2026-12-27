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

// the age questions and whose books these are, as Ali answered them (2026-12-27: no violence, sexual content, bad language, drugs, gambling or
// purchases, readers do not write to each other; it shows other people's books and he has the right to offer them): nothing is submitted
const attempt = async (what, f) => { try { show(what, await f()); } catch (e) { console.log(`${what}: ${String(e.message).slice(0, 1500)}`); } };
const INFO = 'fe6d0943-a7d3-452e-b4b6-0b7a505bf8ca';
const none = ['alcoholTobaccoOrDrugUseOrReferences', 'contests', 'gamblingSimulated', 'gunsOrOtherWeapons', 'medicalOrTreatmentInformation', 'profanityOrCrudeHumor', 'sexualContentGraphicAndNudity', 'sexualContentOrNudity', 'horrorOrFearThemes', 'matureOrSuggestiveThemes', 'violenceCartoonOrFantasy', 'violenceRealisticProlongedGraphicOrSadistic', 'violenceRealistic'];
await attempt('the age answers before', async () => (await ask(`/v1/appInfos/${INFO}/ageRatingDeclaration`)).data);
await attempt('the age answers', async () => {
  const had = (await ask(`/v1/appInfos/${INFO}/ageRatingDeclaration`)).data;
  const a = {};
  for (const k of none) if (k in had.attributes) a[k] = 'NONE';
  for (const k of ['advertising', 'gambling', 'healthOrWellnessTopics', 'lootBox', 'messagingAndChat', 'parentalControls', 'ageAssurance', 'unrestrictedWebAccess', 'userGeneratedContent', 'socialMedia', 'socialMediaAgeRestricted', 'datingAndRelationships', 'sharedLocation']) if (k in had.attributes) a[k] = false;
  // (what the newest questions take is not written yet in Apple's own pages: where one takes no «false», it is said)
  return (await ask(`/v1/ageRatingDeclarations/${had.id}`, 'PATCH', { data: { type: 'ageRatingDeclarations', id: had.id, attributes: a } })).data.attributes;
});
await attempt('whose content', async () => (await ask(`/v1/apps/${APP}`, 'PATCH', { data: { type: 'apps', id: APP, attributes: { contentRightsDeclaration: 'USES_THIRD_PARTY_CONTENT' } } })).data.attributes.contentRightsDeclaration);
await attempt('the record', async () => (await ask(`/v1/appInfos/${INFO}`)).data.attributes);
