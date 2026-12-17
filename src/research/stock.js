'use strict';
const { PIXABAY_API_KEY, PEXELS_API_KEY } = require('../core/config');

// Free, card-free stock photos (Pixabay or Pexels) as a last-resort image for a demo when the
// business has none of its own. Royalty-free and safe to publish. Generic to the sector, so the
// admin should swap in the business's real photos before going live.

const TIMEOUT_MS = 8000;

// Search terms per sector, chosen to look right for a Rwandan small business site.
const SECTOR_QUERY = {
  hotel: 'hotel room interior', restaurant: 'restaurant food table', clinic: 'medical clinic',
  law: 'law office desk', accounting: 'office business meeting', school: 'school classroom',
  tours: 'rwanda safari landscape', real_estate: 'modern house exterior', construction: 'construction building site',
  garage: 'car repair garage', retail: 'retail shop interior', salon: 'hair salon', kiosk: 'small shop counter',
  generic: 'small business office'
};

function provider() {
  return PIXABAY_API_KEY ? 'pixabay' : PEXELS_API_KEY ? 'pexels' : null;
}
const enabled = () => Boolean(provider());

async function getJson(url, headers) {
  const res = await fetch(url, { headers: { ...headers }, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function photos(sector, count = 5) {
  const q = SECTOR_QUERY[sector] || SECTOR_QUERY.generic;
  if (provider() === 'pixabay') {
    const url = `https://pixabay.com/api/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(q)}&image_type=photo&orientation=horizontal&safesearch=true&per_page=${Math.max(3, count)}`;
    const json = await getJson(url);
    return (json.hits || []).map((h) => h.largeImageURL || h.webformatURL).filter(Boolean).slice(0, count);
  }
  // pexels
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&orientation=landscape&per_page=${Math.max(3, count)}`;
  const json = await getJson(url, { Authorization: PEXELS_API_KEY });
  return (json.photos || []).map((p) => p.src?.large || p.src?.original).filter(Boolean).slice(0, count);
}

module.exports = { enabled, provider, photos, SECTOR_QUERY };
