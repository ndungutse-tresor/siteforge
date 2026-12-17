'use strict';
process.env.DATABASE_URL = 'pglite:memory';
process.env.OPT_OUT_CONTACT = 'WhatsApp 0788 111 222';
process.env.BRAND_NAME = 'SiteForge';

const test = require('node:test');
const assert = require('node:assert/strict');
const { db } = require('../src/core/db');
const { auditComparison, auditProblemKeys } = require('../src/outreach/problems');

test.after(() => db.close());

async function newProspect(fields) {
  const cols = Object.keys(fields);
  const { id } = await db.get(`INSERT INTO prospects (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')}) RETURNING id`, ...Object.values(fields));
  return await db.get('SELECT * FROM prospects WHERE id = ?', id);
}

// checked_at goes oldest -> newest in call order.
let clock = 0;
async function addAudit(prospectId, signals, http_status = 200) {
  clock += 1;
  await db.run(`INSERT INTO audits (prospect_id, checked_at, http_status, signals, score)
    VALUES (?, ?, ?, ?, 0)`, prospectId, new Date(Date.UTC(2026, 0, clock)).toISOString(), http_status, JSON.stringify(signals));
}

test('fewer than two audits: no comparison', async () => {
  const p = await newProspect({ name: 'One Audit', sector: 'retail', website_status: 'live' });
  assert.equal((await auditComparison(p)).has_previous, false);
  await addAudit(p.id, { problem_keys: ['no_https'] });
  assert.equal((await auditComparison(p)).has_previous, false);
});

test('a re-audit marks problems fixed, still present and newly found', async () => {
  const p = await newProspect({ name: 'Kigali Motors', sector: 'garage', website_url: 'https://kigalimotors.rw/', website_status: 'live' });
  await addAudit(p.id, { problem_keys: ['not_mobile', 'no_https', 'no_contact'] });   // previous
  await addAudit(p.id, { problem_keys: ['no_https', 'slow'] });                        // latest

  const cmp = await auditComparison(p);
  assert.equal(cmp.has_previous, true);
  assert.deepEqual(cmp.resolved.map((x) => x.key).sort(), ['no_contact', 'not_mobile']);
  assert.deepEqual(cmp.remaining.map((x) => x.key), ['no_https']);
  assert.deepEqual(cmp.added.map((x) => x.key), ['slow']);
  // Labels are human-readable, not raw keys.
  assert.ok(cmp.resolved.every((x) => x.label && x.label !== x.key));
});

test('old audits without stored keys are reconstructed from signals', async () => {
  const p = await newProspect({ name: 'Old Audit Co', sector: 'retail', website_url: 'https://oldco.rw/', website_status: 'live' });
  await addAudit(p.id, { dns_dead: true }, null);          // previous: domain was dead, no problem_keys stored
  await addAudit(p.id, { no_contact: true }, 200);         // latest: live but no contact link

  assert.deepEqual(auditProblemKeys({ signals: JSON.stringify({ dns_dead: true }), http_status: null }), ['dns-dead']);
  const cmp = await auditComparison(p);
  assert.deepEqual(cmp.resolved.map((x) => x.key), ['dns-dead']);
  assert.deepEqual(cmp.added.map((x) => x.key), ['no_contact']);
});
