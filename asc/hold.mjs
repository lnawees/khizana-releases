// (Ali, 2026-12-31: 1.1.1 is not to go public in any store) A version that is not public yet is set to be released by hand; one that is
// public is only looked at. Nothing is withdrawn here.
export const go = async (ask, VERSIONS, APP) => {
  const PUBLIC = ['READY_FOR_DISTRIBUTION', 'READY_FOR_SALE', 'PROCESSING_FOR_DISTRIBUTION', 'PROCESSING_FOR_APP_STORE'];
  const see = async (p, w) => { const a = (await ask(`/v1/appStoreVersions/${VERSIONS[p]}`)).data.attributes; console.log(p, w, JSON.stringify({ version: a.versionString, state: a.appVersionState, old: a.appStoreState, release: a.releaseType, made: a.createdDate })); return a; };
  for (const p of ['MAC_OS', 'IOS']) {
    const a = await see(p, 'stands:');
    if (PUBLIC.includes(a.appVersionState) || PUBLIC.includes(a.appStoreState)) { console.log(p, 'IS PUBLIC or on its way: nothing changed'); continue; }
    if (a.releaseType !== 'MANUAL') { try { await ask(`/v1/appStoreVersions/${VERSIONS[p]}`, 'PATCH', { data: { type: 'appStoreVersions', id: VERSIONS[p], attributes: { releaseType: 'MANUAL' } } }); console.log(p, 'set to MANUAL'); } catch (e) { console.log(p, 'REFUSED:', e.message.slice(0, 500)); } }
    await see(p, 'now:');
  }
  try {
    const v = (await ask(`/v1/apps/${APP}/appAvailabilityV2`)).data, all = []; let u = `/v2/appAvailabilities/${v.id}/territoryAvailabilities?limit=200&include=territory`;
    while (u) { const r = await ask(u); all.push(...r.data); u = r.links?.next; }
    const n = {}; for (const t of all) { const k = JSON.stringify([t.attributes.available, t.attributes.contentStatuses]); n[k] = (n[k] || 0) + 1; }
    console.log('new countries by themselves:', v.attributes.availableInNewTerritories, '| countries:', all.length, JSON.stringify(n));
    console.log('Iraq:', JSON.stringify(all.filter((t) => t.relationships?.territory?.data?.id === 'IRQ').map((t) => t.attributes)));
  } catch (e) { console.log('countries:', e.message.slice(0, 300)); }
  for (const s of (await ask(`/v1/reviewSubmissions?filter[app]=${APP}&limit=10`)).data) console.log('review:', s.attributes.platform, s.attributes.state, s.attributes.submittedDate);
};
