// A link for the Mac's outside testers alone, for one who can't open the letter Apple wrote. This log is public: the link is written
// here only locked with a key whose other half never leaves the session that asked; no name and no address either.
import { publicEncrypt, constants } from 'node:crypto';
import { ask } from './last-steps.mjs';
export const go = async (LIMIT) => {
const PUB = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAvqCYV6sme4JAa1khXwMl
2mh090YBZUx5Bl576Z3UZXDvl5kx33F1UIWb2OIBVYq6BxOtwTJ6p0ZFm79id/Gf
FtVZ5tTnUuwqby9qzA1HHFVNckEGrNSwxyUsKDcH1+10/M6ZvolE8CqugtWQTa6l
C++425j0n+hlc0eb/mutPJK5c2RBe1bokAY0j3iiQLYfFBWrM+OT9ClwKRdn4XMq
QhKtjiu0L2tG+8TZYRQhcM0QJTkDGpfpPl/+qJuz4I3RprNwFrOZx8YgqT7YrQ6A
RMGoijLE6O1B3AiEU4y3il1+hyGzOoro6v7QA1DmHMLAHfBxwBmbvLDYoT5eynK9
9wIDAQAB
-----END PUBLIC KEY-----`;
const APP = '6852458264', safe = (e) => String(e.message).replace(/https?:\S+/g, '…').replace(/\S+@\S+/g, '…').slice(0, 400);
const get = async () => (await ask(`/v1/apps/${APP}/betaGroups?limit=20`)).data.find((g) => g.attributes.name === 'Outside testers of the Mac');
const g = await get(); if (!g) { console.log('no such group'); process.exit(1); }
const tell = (a) => console.log(JSON.stringify({ internal: a.isInternalGroup, link: !!a.publicLink, on: a.publicLinkEnabled, limited: a.publicLinkLimitEnabled, limit: a.publicLinkLimit }));
tell(g.attributes);
const b = (await ask(`/v1/betaGroups/${g.id}/builds?limit=10`)).data;
for (const x of b) { const d = (await ask(`/v1/builds/${x.id}/buildBetaDetail`)).data.attributes; console.log('its copy', x.attributes.version, x.attributes.processingState, d.externalBuildState, 'expired:', x.attributes.expired, 'until', x.attributes.expirationDate); }
console.log('testers:', (await ask(`/v1/betaGroups/${g.id}/betaTesters?limit=50`)).data.map((t) => t.attributes.state).join(' '));
if (LIMIT) {
  try { await ask(`/v1/betaGroups/${g.id}`, 'PATCH', { data: { type: 'betaGroups', id: g.id, attributes: { publicLinkEnabled: true, publicLinkLimitEnabled: true, publicLinkLimit: LIMIT } } }); } catch (e) { console.log('Apple refused:', safe(e)); process.exit(1); }
  const a = (await get()).attributes; tell(a);
  if (a.publicLink) console.log('LOCKED ' + publicEncrypt({ key: PUB, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, Buffer.from(a.publicLink)).toString('base64'));
}
};
