'use strict';
const { GOOGLE_CSE_KEY, GOOGLE_CSE_CX } = require('../core/config');

// Google Programmable Search (Custom Search JSON API). Free 100 searches/day and, unlike the Places
// API, no billing card is required for that free tier. Needs an API key (GOOGLE_CSE_KEY) and a
// search-engine id (GOOGLE_CSE_CX). Used to find a business's photos and website by name.

const BASE = 'https://www.googleapis.com/customsearch/v1';
const TIMEOUT_MS = 10000;
const enabled = () => Boolean(GOOGLE_CSE_KEY && GOOGLE_CSE_CX);

async function call(params) {
  const url = `${BASE}?${new URLSearchParams({ key: GOOGLE_CSE_KEY, cx: GOOGLE_CSE_CX, ...params })}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Google Search ${res.status}: ${json.error?.message || 'error'}`);
  return json.items || [];
}

// Image URLs for a business, newest API "image" search mode.
async function images(query, count = 6) {
  const items = await call({ q: query, searchType: 'image', num: String(Math.min(10, count)), safe: 'active', imgSize: 'large' });
  return items.map((i) => i.link).filter((u) => /^https?:\/\//i.test(u)).slice(0, count);
}

// Best guess at the business's own website, skipping directories and social networks.
const DIRECTORY = /facebook\.|instagram\.|tripadvisor\.|linkedin\.|youtube\.|yellowpages|google\.|booking\.com|wikipedia\./i;
async function findWebsite(query) {
  const items = await call({ q: query, num: '5' });
  const hit = items.map((i) => i.link).find((u) => /^https?:\/\//i.test(u) && !DIRECTORY.test(u));
  return hit || '';
}

module.exports = { enabled, images, findWebsite };
