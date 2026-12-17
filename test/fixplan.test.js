'use strict';
process.env.DATABASE_URL = 'pglite:memory';
process.env.OPT_OUT_CONTACT = 'WhatsApp 0788 111 222';
process.env.BRAND_NAME = 'SiteForge';

const test = require('node:test');
const assert = require('node:assert/strict');
const { db } = require('../src/core/db');
const { problemReport } = require('../src/outreach/problems');
const { buildPlan } = require('../src/research/fixplan');

test.after(() => db.close());

async function prospect(fields, audit) {
  const cols = Object.keys(fields);
  const { id } = await db.get(`INSERT INTO prospects (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')}) RETURNING id`, ...Object.values(fields));
  if (audit) {
    await db.run(`INSERT INTO audits (prospect_id, http_status, final_url, load_ms, last_copyright_year, signals, score)
      VALUES (?, ?, ?, ?, ?, ?, 0)`, id, audit.http_status ?? null, audit.final_url ?? null, audit.load_ms ?? null,
      audit.year ?? null, JSON.stringify(audit.signals || {}));
  }
  return await db.get('SELECT * FROM prospects WHERE id = ?', id);
}

test('no issues -> no plan', () => {
  assert.equal(buildPlan({ name: 'X', sector: 'retail' }, []), null);
  assert.equal(buildPlan({ name: 'X', sector: 'retail' }, null), null);
});

test('a hotel with no website: plan is sector-aware, ordered, with steps, quick wins and questions', async () => {
  const p = await prospect({ name: 'Iwawe Hotel', sector: 'hotel', website_status: 'none', score: 70 },
    { signals: {} });
  const { issues } = await problemReport(p.id);
  const plan = buildPlan(p, issues);

  // One step per problem, aimed at the business.
  assert.equal(plan.steps.length, 1);
  assert.equal(plan.steps[0].title, 'Build a basic website');
  assert.ok(plan.steps[0].actions.some((a) => /rooms and rates/.test(a)), 'uses the hotel content line');
  assert.ok(/Iwawe Hotel/.test(plan.steps[0].success_looks_like), 'success check names the business');
  assert.ok(/hotel/i.test(plan.executive_summary));

  // Sector with prices gets the extra owner question.
  assert.ok(plan.questions.some((q) => /prices, menu or packages/.test(q)));
  assert.ok(plan.questions.length <= 5);

  // A free Google Business Profile quick win for a business with no site.
  assert.ok(plan.quick_wins.some((w) => /Google Business Profile/.test(w)));
});

test('a live site with several issues: steps stay ordered by severity and the domain is filled in', async () => {
  const p = await prospect({ name: 'Kigali Motors', sector: 'garage', website_url: 'https://kigalimotors.rw/', website_status: 'live', score: 30 },
    { http_status: 200, final_url: 'http://kigalimotors.rw/', signals: { no_https: true, not_mobile: true, no_contact: true, old_copyright: true }, year: 2019 });
  const { issues } = await problemReport(p.id);
  const plan = buildPlan(p, issues);

  // Highest severity first (high before medium).
  assert.deepEqual(plan.steps.map((s) => s.title).slice(0, 2), ['Make the site work on phones', 'Turn on HTTPS']);
  assert.ok(plan.steps.length <= 7);
  assert.ok(plan.quick_wins.some((w) => /call and WhatsApp/i.test(w)));
});
