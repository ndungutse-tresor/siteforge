'use strict';

// Wikidata + Wikimedia Commons lookup. Free, no API key. Useful for well-known businesses
// (big hotels, hospitals, schools): a short description, an official website and a photo.
// Small businesses usually have no entity, so this returns empty - that is expected.

const TIMEOUT_MS = 8000;
const UA = 'siteforge-prospecting/0.1 (contact: admin)';

async function getJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const enabled = () => true; // no key needed

async function lookup(name) {
  const out = { label: '', description: '', website: '', images: [] };
  if (!name) return out;
  const search = await getJson(`https://www.wikidata.org/w/api.php?action=wbsearchentities&format=json&origin=*&type=item&language=en&limit=1&search=${encodeURIComponent(name)}`);
  const hit = search?.search?.[0];
  if (!hit) return out;
  out.label = hit.label || '';
  out.description = hit.description || '';
  const ent = await getJson(`https://www.wikidata.org/wiki/Special:EntityData/${hit.id}.json`);
  const claims = ent?.entities?.[hit.id]?.claims || {};
  const file = claims.P18?.[0]?.mainsnak?.datavalue?.value;
  if (file) out.images.push(`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(String(file).replace(/ /g, '_'))}?width=1600`);
  const site = claims.P856?.[0]?.mainsnak?.datavalue?.value;
  if (typeof site === 'string') out.website = site;
  return out;
}

module.exports = { enabled, lookup };
