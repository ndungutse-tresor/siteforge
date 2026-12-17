'use strict';

// Sector-themed hero artwork for demo sites that have no photo yet. Built as pure SVG from the
// template's own colours and embedded as a data URI, so it always renders - offline and instantly -
// and looks designed rather than empty. When the owner adds a real photo on the Site tab, the
// photo replaces this automatically (see layout.js).

// One faint, tiled line motif per template, drawn in a 40x40 tile (paths sit in a 24x24 box at 8,8).
const MOTIF = {
  hospitality: "<path d='M11 10h18v7a9 9 0 0 1-9 9 9 9 0 0 1-9-9zM29 11h3a3 3 0 0 1 0 6h-3'/><path d='M20 30v4'/>",
  clinic: "<path d='M17 9h6v6h6v6h-6v6h-6v-6h-6v-6h6z'/>",
  professional: "<path d='M11 31V16l9-6 9 6v15'/><path d='M9 31h22M17 31v-7h6v7'/>",
  school: "<path d='M20 9 8 15l12 6 12-6z'/><path d='M13 18v6c0 2 3.1 3.5 7 3.5s7-1.5 7-3.5v-6'/>",
  retail: "<path d='M13 15h14l1.5 16h-17z'/><path d='M16 15a4 4 0 0 1 8 0'/>",
  tours: "<path d='M8 30 16 16l5 8 3-4 8 10z'/><circle cx='27' cy='13' r='3.5'/>",
  construction: "<path d='M9 29a11 11 0 0 1 22 0z'/><path d='M15 17a5 5 0 0 1 10 0v3H15z'/>",
  generic: "<circle cx='20' cy='20' r='8'/><circle cx='20' cy='20' r='3'/>"
};

// Darkens (pct<0) or lightens (pct>0) a #rrggbb colour.
function shade(hex, pct) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
    .map((x) => Math.max(0, Math.min(255, Math.round(x + x * pct))));
  return '#' + ((1 << 24) + (ch[0] << 16) + (ch[1] << 8) + ch[2]).toString(16).slice(1);
}

// Data URI, safe to drop unquoted into CSS url(...) and an HTML style="" attribute.
function dataUri(svg) {
  return 'data:image/svg+xml,' + encodeURIComponent(svg)
    .replace(/\(/g, '%28').replace(/\)/g, '%29').replace(/'/g, '%27');
}

// A rich gradient + tiled motif + soft light/shadow blobs, for the hero background when there is
// no photo. Text drawn over it is white with a dark overlay (layout.js), so contrast is guaranteed.
function heroArt(templateKey, theme) {
  const accent = theme.colors.accent;
  const motif = MOTIF[templateKey] || MOTIF.generic;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 675' preserveAspectRatio='xMidYMid slice'>`
    + `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>`
    + `<stop offset='0' stop-color='${shade(accent, -0.45)}'/><stop offset='1' stop-color='${shade(accent, 0.1)}'/>`
    + `</linearGradient><pattern id='p' width='40' height='40' patternUnits='userSpaceOnUse'>`
    + `<g fill='none' stroke='#ffffff' stroke-width='1.4' stroke-linejoin='round' stroke-linecap='round' opacity='0.09'>${motif}</g>`
    + `</pattern></defs>`
    + `<rect width='1200' height='675' fill='url(#g)'/>`
    + `<circle cx='1010' cy='150' r='300' fill='#ffffff' opacity='0.07'/>`
    + `<circle cx='180' cy='620' r='240' fill='#000000' opacity='0.10'/>`
    + `<rect width='1200' height='675' fill='url(#p)'/></svg>`;
  return dataUri(svg);
}

module.exports = { heroArt, shade, dataUri };
