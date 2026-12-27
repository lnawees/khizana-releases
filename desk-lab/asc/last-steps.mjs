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

// THE LAST STEPS OF THE MAC'S COPY, for the day of the public release: copy this file over desk-lab/go/asc.mjs with the three words
// below set, and push. `prepare` changes nothing that cannot be put back; `submit` hands the version to Apple's reviewers.
//   before it: mac.yml made the copy from the public release's commit and sent it (`archive=<run>`, `build=<BUILD>`); the name, the
//   telephone and the e-mail for the reviewers are typed by Ali; App Privacy is answered and published in the browser.
const RELEASE = '0.0.0', BUILD = '2', STEP = 'prepare';
const VERSION = 'b2dc842b-a8f4-425e-a7f1-bfe5c5241bc2';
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
const v = (await ask(`/v1/appStoreVersions/${VERSION}`)).data.attributes;
show('the version', { version: v.versionString, state: v.appVersionState || v.appStoreState, release: v.releaseType });
const open = async () => (await ask(`/v1/reviewSubmissions?filter[app]=${APP}&filter[platform]=MAC_OS&filter[state]=READY_FOR_REVIEW&limit=1`)).data[0]?.id;
if (STEP === 'prepare') {
  if (v.versionString !== RELEASE) await must('its number', said(`/v1/appStoreVersions/${VERSION}`, 'PATCH', { data: { type: 'appStoreVersions', id: VERSION, attributes: { versionString: RELEASE } } }));
  let b;
  for (let i = 0; i < 50; i++) { // (Apple works on a copy for some minutes after it was sent)
    b = (await ask(`/v1/builds?filter[app]=${APP}&filter[preReleaseVersion.platform]=MAC_OS&filter[preReleaseVersion.version]=${RELEASE}&filter[version]=${BUILD}&limit=1`)).data[0];
    if (b?.attributes.processingState === 'VALID') break;
    await new Promise((r) => setTimeout(r, 20000));
  }
  if (b?.attributes.processingState !== 'VALID') { console.log(`copy ${BUILD} of ${RELEASE} is not there: ${b?.attributes.processingState || 'never sent'}`); process.exit(1); }
  // (his standing answer, 2026-12-26 15:34: the encryption in it is of the kind that needs no papers)
  if (b.attributes.usesNonExemptEncryption === null || b.attributes.usesNonExemptEncryption === undefined) await must('its encryption answer', said(`/v1/builds/${b.id}`, 'PATCH', { data: { type: 'builds', id: b.id, attributes: { usesNonExemptEncryption: false } } }));
  await must('laid in the version', said(`/v1/appStoreVersions/${VERSION}/relationships/build`, 'PATCH', { data: { type: 'builds', id: b.id } }));
  let review = await open();
  if (!review) review = (await must('a review, not sent', said('/v1/reviewSubmissions', 'POST', { data: { type: 'reviewSubmissions', attributes: { platform: 'MAC_OS' }, relationships: { app: { data: { type: 'apps', id: APP } } } } }))).id;
  await must('the version laid in it: nothing is missing when this is 201', said('/v1/reviewSubmissionItems', 'POST', { data: { type: 'reviewSubmissionItems', relationships: { reviewSubmission: { data: { type: 'reviewSubmissions', id: review } }, appStoreVersion: { data: { type: 'appStoreVersions', id: VERSION } } } } }));
} else if (STEP === 'submit') {
  const review = await open();
  if (!review) { console.log('no review is ready: `prepare` first'); process.exit(1); }
  const l = (await ask(`/v1/reviewSubmissions/${review}/items?limit=10`)).data;
  if (l.length !== 1) { console.log(`the review holds ${l.length} things, not one: looked at by hand first`); process.exit(1); }
  await must('SENT TO APPLE', said(`/v1/reviewSubmissions/${review}`, 'PATCH', { data: { type: 'reviewSubmissions', id: review, attributes: { submitted: true } } }));
}
const n = (await ask(`/v1/appStoreVersions/${VERSION}`)).data.attributes;
show('the version now', { version: n.versionString, state: n.appVersionState || n.appStoreState, release: n.releaseType });
