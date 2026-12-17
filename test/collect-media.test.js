'use strict';
process.env.DATABASE_URL = 'pglite:memory';
process.env.BRAND_NAME = 'SiteForge';

const test = require('node:test');
const assert = require('node:assert/strict');
const { db } = require('../src/core/db');
const { extractFromHtml, findImages, bestFound } = require('../src/research/collect');

test.after(() => db.close());

test('findImages collects photos as absolute URLs and skips logos, icons and svgs', () => {
  const html = `<img src="/logo.png"><img src="https://s.rw/room.jpg">
    <img data-src="/photos/pool.jpg"><img src="/assets/icon-star.png"><img src="/x.svg">`;
  const imgs = findImages(html, 'https://s.rw/about', 'https://s.rw/hero.jpg');
  assert.deepEqual(imgs, ['https://s.rw/hero.jpg', 'https://s.rw/room.jpg', 'https://s.rw/photos/pool.jpg']);
});

test('extractFromHtml exposes og:image and page images', () => {
  const html = '<head><meta property="og:image" content="https://s.rw/og.jpg"></head><body><img src="https://s.rw/a.jpg"></body>';
  const ex = extractFromHtml(html, 'https://s.rw/', 'Shop');
  assert.equal(ex.image, 'https://s.rw/og.jpg');
  assert.ok(ex.images.includes('https://s.rw/a.jpg'));
});

test('bestFound falls back to the audit page when no collection was run', async () => {
  const { id } = await db.get("INSERT INTO prospects (name, sector) VALUES ('Audit Only', 'retail') RETURNING id");
  assert.equal(await bestFound(id), null); // nothing yet
  await db.run('INSERT INTO audits (prospect_id, signals, score) VALUES (?, ?, 0)', id,
    JSON.stringify({ page: { images: ['https://s.rw/a.jpg'], description: 'A shop', services: ['Shoes'], socials: { facebook: 'shop' } } }));
  const f = await bestFound(id);
  assert.deepEqual(f.images, ['https://s.rw/a.jpg']);
  assert.equal(f.description, 'A shop');
  assert.deepEqual(f.socials, { facebook: 'shop' });
});

test('a real collection is preferred over the audit page', async () => {
  const { id } = await db.get("INSERT INTO prospects (name, sector) VALUES ('Both', 'retail') RETURNING id");
  await db.run('INSERT INTO audits (prospect_id, signals, score) VALUES (?, ?, 0)', id, JSON.stringify({ page: { images: ['https://s.rw/audit.jpg'] } }));
  await db.run('INSERT INTO research (prospect_id, collected_at, data) VALUES (?, now(), ?)', id,
    JSON.stringify({ found: { images: ['https://s.rw/collected.jpg'] } }));
  const f = await bestFound(id);
  assert.deepEqual(f.images, ['https://s.rw/collected.jpg']);
});
