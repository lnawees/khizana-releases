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
const LINK = null; // (null: not asked; 0: only looked at; 2: for two people)
if (LINK !== null) { await (await import('./mac-link.mjs')).go(ask, LINK); process.exit(); }
const show = (what, v) => console.log(`${what}:`, typeof v === 'string' ? v : JSON.stringify(v, null, 1));

// THE LAST STEPS OF THE MAC'S COPY AND OF THE IPHONE'S AND IPAD'S, for the day of the public release: copy this file over
// desk-lab/go/asc.mjs with the words below set, and push. `look` only says what stands there; `prepare` changes nothing that cannot be put
// back; `submit` hands both versions to Apple's reviewers.
//   before it: mac.yml made the Mac's copy from the public release's commit and sent it (`archive=<run>`, `build=<BUILDS.MAC_OS>`), and
//   ios.yml the iPhone's (`BUILDS.IOS`); App Privacy is answered and published in the browser. A platform is left out by an empty number.
const RELEASE = '1.1.1', BUILDS = { MAC_OS: '3', IOS: '17' }, STEP = 'look';
const VERSIONS = { MAC_OS: 'b2dc842b-a8f4-425e-a7f1-bfe5c5241bc2', IOS: '9dfd4f36-0037-4908-8c3b-e62b72c12d02' };
const HOLD = true;
if (HOLD) { await (await import('./hold.mjs')).go(ask, VERSIONS, APP); process.exit(); }
async function said(path, method, data) {
  const r = await fetch(`https://api.appstoreconnect.apple.com${path}`, { method, headers: { Authorization: `Bearer ${token()}`, 'Content-Type': 'application/json' }, body: JSON.stringify(data) }), t = await r.text(), j = t ? JSON.parse(t) : {}, errors = [];
  for (const e of j.errors || []) {
    errors.push(`${e.code}: ${e.title} ${e.detail || ''}`);
    for (const [where, l] of Object.entries(e.meta?.associatedErrors || {})) for (const x of l) errors.push(`   ${where.replace(/[0-9a-f-]{30,}/g, '…')} | ${x.code} | ${x.title} ${x.detail || ''}`);
  }
  return { status: r.status, id: j.data?.id, state: j.data?.attributes?.state, errors };
}
const must = async (what, p) => { const r = await p; show(what, r); if (r.status >= 300) { console.log('stopped there'); process.exit(1); } return r; };
if (RELEASE === '0.0.0') { console.log('the release is not named'); process.exit(1); }
const open = async (platform) => (await ask(`/v1/reviewSubmissions?filter[app]=${APP}&filter[platform]=${platform}&filter[state]=READY_FOR_REVIEW&limit=1`)).data[0]?.id;
const look = async (platform, when) => {
  const id = VERSIONS[platform], a = (await ask(`/v1/appStoreVersions/${id}`)).data.attributes, [l] = (await ask(`/v1/appStoreVersions/${id}/appStoreVersionLocalizations`)).data, b = (await ask(`/v1/appStoreVersions/${id}/build`).catch(() => ({}))).data;
  const sets = (await ask(`/v1/appStoreVersionLocalizations/${l.id}/appScreenshotSets`)).data, pictures = {};
  for (const s of sets) pictures[s.attributes.screenshotDisplayType] = (await ask(`/v1/appScreenshotSets/${s.id}/appScreenshots?limit=50`)).data.map((p) => p.attributes.assetDeliveryState?.state).join(' ');
  show(`${platform} ${when}`, { version: a.versionString, state: a.appVersionState || a.appStoreState, release: a.releaseType, text: l.attributes.description?.length, keywords: l.attributes.keywords?.length, pictures, copy: b ? `${b.attributes.version} ${b.attributes.processingState}` : 'none' });
  return a;
};
if (STEP === 'look') for (const i of (await ask(`/v1/apps/${APP}/appInfos`)).data) {
  const d = await ask(`/v1/appInfos/${i.id}/ageRatingDeclaration`).catch((e) => ({ data: { attributes: e.message } }));
  show('its ages', { state: i.attributes.state, rating: i.attributes.appStoreAgeRating, unanswered: Object.entries(d.data.attributes).filter(([, x]) => x === null).map(([k]) => k), answers: d.data.attributes });
}
if (STEP === 'look') for (const platform of ['IOS', 'MAC_OS']) show(`${platform}'s newest copies`, (await ask(`/v1/builds?filter[app]=${APP}&filter[preReleaseVersion.platform]=${platform}&sort=-uploadedDate&limit=5&include=preReleaseVersion`)).data.map((b) => `${b.attributes.version} ${b.attributes.processingState} ${b.attributes.uploadedDate}`));
for (const platform of Object.keys(BUILDS).filter((p) => BUILDS[p])) {
  const VERSION = VERSIONS[platform], BUILD = BUILDS[platform], v = await look(platform, 'as it stands');
  if (STEP === 'prepare') {
    if (v.versionString !== RELEASE) await must('its number', said(`/v1/appStoreVersions/${VERSION}`, 'PATCH', { data: { type: 'appStoreVersions', id: VERSION, attributes: { versionString: RELEASE } } }));
    // (Ali, 2026-12-28: it goes public as soon as Apple approves it)
    if (v.releaseType !== 'AFTER_APPROVAL') await must('public as soon as it is approved', said(`/v1/appStoreVersions/${VERSION}`, 'PATCH', { data: { type: 'appStoreVersions', id: VERSION, attributes: { releaseType: 'AFTER_APPROVAL' } } }));
    let b;
    for (let i = 0; i < 25; i++) { // (Apple works on a copy for some minutes after it was sent)
      b = (await ask(`/v1/builds?filter[app]=${APP}&filter[preReleaseVersion.platform]=${platform}&filter[preReleaseVersion.version]=${RELEASE}&filter[version]=${BUILD}&limit=1`)).data[0];
      if (b?.attributes.processingState === 'VALID') break;
      await new Promise((r) => setTimeout(r, 20000));
    }
    if (b?.attributes.processingState !== 'VALID') { console.log(`copy ${BUILD} of ${RELEASE} is not there: ${b?.attributes.processingState || 'never sent'}`); process.exit(1); }
    // (his standing answer, 2026-12-26 15:34: the encryption in it is of the kind that needs no papers)
    if (b.attributes.usesNonExemptEncryption === null || b.attributes.usesNonExemptEncryption === undefined) await must('its encryption answer', said(`/v1/builds/${b.id}`, 'PATCH', { data: { type: 'builds', id: b.id, attributes: { usesNonExemptEncryption: false } } }));
    await must('laid in the version', said(`/v1/appStoreVersions/${VERSION}/relationships/build`, 'PATCH', { data: { type: 'builds', id: b.id } }));
    let review = await open(platform);
    if (!review) review = (await must('a review, not sent', said('/v1/reviewSubmissions', 'POST', { data: { type: 'reviewSubmissions', attributes: { platform }, relationships: { app: { data: { type: 'apps', id: APP } } } } }))).id;
    if ((await ask(`/v1/reviewSubmissions/${review}/items?limit=10`)).data.length) show('the version', 'is laid in the review already');
    else await must('the version laid in it: nothing is missing when this is 201', said('/v1/reviewSubmissionItems', 'POST', { data: { type: 'reviewSubmissionItems', relationships: { reviewSubmission: { data: { type: 'reviewSubmissions', id: review } }, appStoreVersion: { data: { type: 'appStoreVersions', id: VERSION } } } } }));
  } else if (STEP === 'submit') {
    const review = await open(platform);
    if (!review) { console.log('no review is ready: `prepare` first'); process.exit(1); }
    const l = (await ask(`/v1/reviewSubmissions/${review}/items?limit=10`)).data;
    if (l.length !== 1) { console.log(`the review holds ${l.length} things, not one: looked at by hand first`); process.exit(1); }
    await must('SENT TO APPLE', said(`/v1/reviewSubmissions/${review}`, 'PATCH', { data: { type: 'reviewSubmissions', id: review, attributes: { submitted: true } } }));
  }
  if (STEP !== 'look') await look(platform, 'now');
}
// run of 2026-12-31T16:42:34Z
