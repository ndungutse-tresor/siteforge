'use strict';
const { LIMITS } = require('./schema');
const { SECTOR_COPY } = require('./templates/sector-copy');

// Placeholder copy used when no Claude API key is set, so the pipeline still runs. Sector-specific
// where we have it (English + Kinyarwanda), generic otherwise. It is still a draft: rewrite it in
// the brief editor before showing a client.
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);

const T = {
  en: {
    head: (b) => b.business_name,
    sub: (b, where) => `${b.sector_label} in ${where}.`,
    about: (b, where) => `${b.business_name} serves customers in ${where}. Visit us, call us, or send a WhatsApp message and we will help you.`,
    svc: 'Contact us for details about this service.',
    why: ['Friendly, reliable service', 'Easy to reach by phone and WhatsApp', `Based in Kigali`],
    cta: 'Contact us',
    defaults: ['Our main service', 'Advice and support', 'Orders and bookings']
  },
  rw: {
    head: (b) => b.business_name,
    sub: (b, where) => `Murakaza neza! Turi i ${where}.`,
    about: (b, where) => `${b.business_name} ikorera abakiriya i ${where}. Ngwino udusure, uduhamagare cyangwa utwandikire kuri WhatsApp tugufashe.`,
    svc: 'Twandikire umenye byinshi kuri iyi serivisi.',
    why: ['Serivisi nziza kandi yizewe', 'Utubona byoroshye kuri telefoni na WhatsApp', 'Turi i Kigali'],
    cta: 'Twandikire',
    defaults: ['Serivisi yacu nyamukuru', 'Inama n\'ubufasha', 'Gutumiza no kubika umwanya']
  },
  fr: {
    head: (b) => b.business_name,
    sub: (b, where) => `${b.sector_label} à ${where}.`,
    about: (b, where) => `${b.business_name} accueille ses clients à ${where}. Passez nous voir, appelez-nous ou écrivez-nous sur WhatsApp.`,
    svc: 'Contactez-nous pour en savoir plus sur ce service.',
    why: ['Un service fiable et chaleureux', 'Joignable par téléphone et WhatsApp', 'Basé à Kigali'],
    cta: 'Contactez-nous',
    defaults: ['Notre service principal', 'Conseil et accompagnement', 'Commandes et réservations']
  }
};

function fallbackContent(brief) {
  const where = [brief.area, brief.district, 'Kigali'].filter(Boolean).join(', ');
  const copy = SECTOR_COPY[brief.sector];
  const fillVars = (s) => String(s).replace(/\{name\}/g, brief.business_name).replace(/\{where\}/g, where);
  const content = {};
  for (const l of brief.languages) {
    const t = T[l];
    const hasText = copy && (l === 'en' || l === 'rw'); // sector sub/about/why written for en + rw
    const svcDesc = (s) => (l === 'rw' ? s.rw : l === 'en' ? s.en : t.svc);

    // Services: the admin's own list first; otherwise the sector's services; otherwise generic.
    let services;
    if (brief.services.length >= 3) {
      services = brief.services.map((n) => ({ title: n, description: t.svc }));
    } else if (copy) {
      services = [...brief.services.map((n) => ({ title: n, description: t.svc })),
        ...copy.services.map((s) => ({ title: s.title, description: svcDesc(s) }))];
    } else {
      services = [...brief.services, ...t.defaults].map((n) => ({ title: n, description: t.svc }));
    }

    const sub = hasText ? fillVars(copy.sub[l]) : t.sub(brief, where);
    content[l] = {
      hero_headline: cut(t.head(brief), LIMITS.hero_headline),
      hero_sub: cut(sub, LIMITS.hero_sub),
      about_paragraph: cut(hasText ? fillVars(copy.about[l]) : t.about(brief, where), LIMITS.about_paragraph),
      services: services.slice(0, 6).map((s) => ({ title: cut(s.title, LIMITS.service_title), description: cut(s.description, LIMITS.service_description) })),
      why_us: (hasText ? copy.why[l] : t.why).map((w) => cut(w, LIMITS.why_us_item)),
      cta_text: t.cta,
      meta_description: cut(`${brief.business_name} – ${sub}`, LIMITS.meta_description)
    };
  }
  return { content, source: 'fallback', attempts: 0 };
}

module.exports = { fallbackContent };
