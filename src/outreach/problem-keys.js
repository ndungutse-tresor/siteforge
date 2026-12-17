'use strict';

// Which website problems an audit result implies, as a list of problem keys (see outreach/problems.js).
// Pure: no database and no other project modules, so the auditor can stamp every audit with its keys
// and the re-audit comparison can read them back, without a circular import.

// Statuses that mean "no working website" - each is its own problem key.
const NEW_STATUSES = new Set(['none', 'dns-dead', 'taken-over', 'parked', 'social-only', 'invalid-url', 'ssl-error', 'timeout', 'unreachable']);
// Problems a working ('live') site can still have, checked from the audit's signal flags.
const UPDATE_KEYS = ['not_mobile', 'no_https', 'no_contact', 'slow', 'old_copyright', 'obsolete_tech'];

// Derives the problem keys from a website_status and the audit's signals. Excludes dead_email,
// which depends on contact research rather than the website audit.
function websiteProblemKeys(status, signals = {}) {
  const keys = [];
  if (NEW_STATUSES.has(status)) keys.push(status);
  else if (/^http-\d+$/.test(status)) keys.push('http_error');
  if (status === 'live' || status === 'taken-over') {
    for (const k of UPDATE_KEYS) if (signals[k] && !(status === 'taken-over' && k === 'no_https')) keys.push(k);
  }
  return keys;
}

module.exports = { websiteProblemKeys, NEW_STATUSES, UPDATE_KEYS };
