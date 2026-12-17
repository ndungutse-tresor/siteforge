'use strict';
const { sectorInfo } = require('../prospecting/sectors');
const { normalizeUrl } = require('../scoring/auditor');

// Turns the audit's discovered problems into a plain, do-it-yourself action plan.
// Rule-based, so it needs no API key: it is the built-in alternative to the DeepSeek
// plan in research/ai-analysis.js, and returns the same shape so the admin can render
// both the same way: { executive_summary, steps[], quick_wins[], questions[] }.

// What a working site for this kind of business needs, so the "build a site" steps are
// about the business activity, not generic. Keyed by the sector keys in prospecting/sectors.js.
const SECTOR_CONTENT = {
  hotel: 'rooms and rates, photos, a booking or enquiry button, and a location map',
  restaurant: 'your menu with prices, opening hours, photos, and a call or WhatsApp button',
  clinic: 'the services you offer, opening hours, location, and a call button for appointments',
  law: 'your practice areas, the team, and a way to request a consultation',
  accounting: 'the services you offer, who you work with, and a contact form',
  school: 'programmes, fees or how to enrol, term dates, and contact details',
  tours: 'your tour packages with prices, photos, and an enquiry or booking button',
  real_estate: 'current listings, the areas you cover, and a contact button',
  construction: 'your services, past projects with photos, and a request-a-quote button',
  garage: 'the services you offer, opening hours, location, and a call button',
  retail: 'what you sell, opening hours, location, and a call or WhatsApp button',
  salon: 'your services with prices, opening hours, photos, and a booking button',
  kiosk: 'what you sell, your opening hours, and where to find you',
  generic: 'what you offer, opening hours, location, and an easy way to contact you'
};

function hostOf(url) {
  try { return normalizeUrl(url)?.hostname.replace(/^www\./, '') || ''; } catch (e) { return ''; }
}

const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (_, k) => (v[k] != null && v[k] !== '' ? v[k] : '?'));

// One step per problem key: the concrete actions and what "done" looks like.
// {domain} and {code} are filled from the prospect / audit. {content} is the sector line above.
const STEPS = {
  none: {
    title: 'Build a basic website',
    actions: ['Put up a simple one-page site covering {content}.', 'Add tap-to-call and WhatsApp buttons at the top.', 'List the site on your free Google Business Profile so it shows on Maps and Search.'],
    success: 'Searching "{name} Kigali" on Google shows your own website with your phone number.'
  },
  'dns-dead': {
    title: 'Get a working web address again',
    actions: ['Check whether you can still renew {domain}; if not, register a new .rw domain.', 'Put a basic site on it covering {content}.', 'Update the link on Google Maps, directories and your business cards.'],
    success: 'Typing your web address opens your site instead of an error page.'
  },
  'taken-over': {
    title: 'Move to a clean web address',
    actions: ['Register a new domain you control.', 'Remove the old address {domain} from Google Maps and directories so customers stop landing on the other site.', 'Build a basic site covering {content}.'],
    success: 'No search for your business leads to the other (spam) site.'
  },
  parked: {
    title: 'Put a real site on your domain',
    actions: ['Replace the placeholder page at {domain} with a site covering {content}.', 'Add call and WhatsApp buttons.'],
    success: 'Opening {domain} shows your business, prices and contact — not a "for sale" page.'
  },
  'social-only': {
    title: 'Get a website you own',
    actions: ['Build a simple site covering {content}.', 'Link it from your Facebook or Instagram bio, and link back to them.', 'Add it to your Google Business Profile.'],
    success: 'People who search on Google, not only on social media, find your prices, hours and location.'
  },
  'invalid-url': {
    title: 'Fix the broken web link',
    actions: ['Set up a real, working website address.', 'Correct the link on Google Maps and every directory that lists it.'],
    success: 'Clicking your website link anywhere opens a working site.'
  },
  'ssl-error': {
    title: 'Fix the security warning',
    actions: ['Install a valid HTTPS certificate (free with Let\'s Encrypt or through your host).', 'Set it to renew itself automatically.', 'Redirect http:// visitors to the https:// address.'],
    success: 'The browser shows a padlock with no "Your connection is not private" warning.'
  },
  timeout: {
    title: 'Get the site loading reliably',
    actions: ['Ask your host why the site does not respond.', 'Move to reliable hosting if it keeps failing.', 'If it cannot be recovered, rebuild a basic site covering {content}.'],
    success: 'The site opens within a few seconds every time you check it.'
  },
  unreachable: {
    title: 'Get the site loading reliably',
    actions: ['Ask your host why the site does not respond.', 'Move to reliable hosting if it keeps failing.', 'If it cannot be recovered, rebuild a basic site covering {content}.'],
    success: 'The site opens within a few seconds every time you check it.'
  },
  http_error: {
    title: 'Fix the error page ({code})',
    actions: ['Find out with your host or developer why the site returns error {code}.', 'Repair or rebuild the affected pages.'],
    success: 'Your pages open normally instead of showing an error.'
  },
  dead_email: {
    title: 'Set up a working business email',
    actions: ['Create an email address on a domain you control.', 'Update it on Google, your invoices and your site.', 'Tell regular contacts your new address.'],
    success: 'A test email to the address arrives instead of bouncing back.'
  },
  not_mobile: {
    title: 'Make the site work on phones',
    actions: ['Switch to a mobile-friendly (responsive) layout.', 'Make buttons and text large enough to tap and read without zooming.'],
    success: 'The site is easy to read and use on a phone, with no sideways scrolling.'
  },
  no_https: {
    title: 'Turn on HTTPS',
    actions: ['Enable a free HTTPS certificate on your host.', 'Redirect all http:// traffic to https://.'],
    success: 'Your site opens as https:// with a padlock and is no longer marked "Not secure".'
  },
  no_contact: {
    title: 'Add clear ways to contact you',
    actions: ['Add tap-to-call and WhatsApp buttons on every page.', 'Show your phone number in the header or footer.'],
    success: 'A visitor can call or message you in one tap from any page.'
  },
  slow: {
    title: 'Speed the site up',
    actions: ['Compress images and remove heavy page elements.', 'Use faster hosting or a caching option.'],
    success: 'The site starts loading in about two seconds on mobile data.'
  },
  old_copyright: {
    title: 'Refresh the content',
    actions: ['Update the year and any out-of-date prices, hours or phone numbers.', 'Add a recent photo or note so the site looks maintained.'],
    success: 'The site looks current, so visitors trust that you are open.'
  },
  obsolete_tech: {
    title: 'Rebuild on current technology',
    actions: ['Rebuild the site on a current, maintained platform.', 'Keep it updated so it stays secure.'],
    success: 'The site runs on supported software with no known security holes.'
  }
};

// A few same-day, no-cost wins worth calling out, when the matching problem is present.
const QUICK_WINS = {
  no_contact: 'Add call and WhatsApp buttons — this can be done today.',
  old_copyright: 'Update the copyright year and check prices and hours are still correct.',
  no_https: 'Ask your host to switch on free HTTPS; most do it in a few clicks.',
  none: 'Create or update your free Google Business Profile so you appear on Maps right away.',
  'social-only': 'Create or update your free Google Business Profile so you appear on Maps right away.'
};

// Builds the plan from the diagnosed issues (outreach/problems.js) and the prospect.
// Returns null when there is nothing to plan (no issues).
function buildPlan(prospect, issues) {
  if (!Array.isArray(issues) || !issues.length) return null;
  const sector = sectorInfo(prospect.sector);
  const vars = {
    name: prospect.name,
    domain: hostOf(prospect.website_url) || 'your domain',
    content: SECTOR_CONTENT[prospect.sector] || SECTOR_CONTENT.generic,
    code: /^http-\d+$/.test(prospect.website_status || '') ? prospect.website_status.slice(5) : ''
  };

  // One step per problem, most damaging first (issues arrive already sorted), capped at 7.
  const seen = new Set();
  const steps = issues.filter((x) => STEPS[x.key] && !seen.has(x.key) && seen.add(x.key)).slice(0, 7).map((x) => {
    const t = STEPS[x.key];
    return {
      title: fill(t.title, vars),
      reason: x.consequence,
      actions: t.actions.map((a) => fill(a, vars)),
      success_looks_like: fill(t.success, vars)
    };
  });

  const quick_wins = [...new Set(issues.map((x) => QUICK_WINS[x.key]).filter(Boolean))].slice(0, 5);

  const questions = ['Do you already own a domain name, or an email on your own domain?',
    'Do you have a logo and a few good photos we can use?',
    'Which phone number should the Call and WhatsApp buttons use?'];
  if (['hotel', 'restaurant', 'salon', 'tours', 'school'].includes(prospect.sector)) {
    questions.push('Can you share your current prices, menu or packages?');
  }

  const n = issues.length;
  const executive_summary = `${prospect.name} is a ${sector.label.toLowerCase()}. The audit found ${n} ${n === 1 ? 'problem' : 'problems'} with how the business appears online, starting with: ${issues[0].problem.toLowerCase()}. This plan fixes them in order, most damaging first. Most steps cost nothing beyond, where needed, a domain name and hosting.`;

  return { executive_summary, steps, quick_wins, questions: questions.slice(0, 5) };
}

module.exports = { buildPlan, SECTOR_CONTENT };
