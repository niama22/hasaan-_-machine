// Génère une illustration SVG par machine dans public/machines/.
// Pour mettre vos vraies photos : déposez vos fichiers (jpg/png/webp) dans public/machines/
// et changez le champ `image` de la machine dans src/data.js.
// Lancer : node scripts/gen-images.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { machines } from '../src/data.js'

const hex = (c) => c.replace('#', '').match(/../g).map((x) => parseInt(x, 16))
const toHex = (a) => '#' + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')
const shade = (c, k) => toHex(hex(c).map((v) => (k > 0 ? v + (255 - v) * k : v * (1 + k))))

const BLUE = '#1d4ed8'
const STEEL = 'url(#steel)'

function defs(id, color) {
  return `<defs>
  <linearGradient id="body-${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${shade(color, 0.25)}"/><stop offset="1" stop-color="${shade(color, -0.18)}"/>
  </linearGradient>
  <linearGradient id="steel" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#9aa1ab"/><stop offset=".5" stop-color="#eef1f5"/><stop offset="1" stop-color="#8d949e"/>
  </linearGradient>
  <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#dcbc94"/><stop offset="1" stop-color="#b8916a"/>
  </linearGradient>
  <radialGradient id="shadow"><stop offset="0" stop-color="#0f172a" stop-opacity=".28"/><stop offset="1" stop-color="#0f172a" stop-opacity="0"/></radialGradient>
</defs>`
}

function spool(x, y, c) {
  return `<rect x="${x - 3}" y="${y - 30}" width="6" height="40" fill="${STEEL}"/>
  <rect x="${x - 24}" y="${y - 22}" width="48" height="8" rx="3" fill="#efe9dc"/>
  <rect x="${x - 19}" y="${y - 14}" width="38" height="34" fill="${c}"/>
  <rect x="${x - 19}" y="${y - 14}" width="12" height="34" fill="#fff" opacity=".18"/>
  <rect x="${x - 24}" y="${y + 18}" width="48" height="8" rx="3" fill="#efe9dc"/>`
}

function armMachine(m, o = {}) {
  const B = `url(#body-${m.id})`
  const dark = ['#141414', '#2c3034'].includes(m.color)
  const edge = dark ? '#ffffff' : '#0f172a'
  const thread = m.type === 'vintage' ? BLUE : m.accent === '#ffffff' ? BLUE : m.accent
  const wheel = dark ? '#1c1c1c' : m.type === 'industrial' ? '#3a3f47' : m.accent
  return `
  <!-- volant -->
  <rect x="612" y="168" width="40" height="170" rx="16" fill="${wheel}"/>
  <rect x="640" y="168" width="12" height="170" rx="6" fill="#000" opacity=".18"/>
  <!-- colonne -->
  <rect x="510" y="200" width="120" height="250" rx="22" fill="${B}"/>
  <!-- bras -->
  <rect x="170" y="176" width="470" height="104" rx="44" fill="${B}"/>
  <rect x="200" y="182" width="400" height="6" rx="3" fill="${edge}" opacity=".12"/>
  <!-- tête -->
  <rect x="150" y="176" width="110" height="196" rx="22" fill="${B}"/>
  <rect x="158" y="184" width="10" height="176" rx="5" fill="#fff" opacity=".16"/>
  <!-- socle -->
  <rect x="100" y="440" width="600" height="56" rx="16" fill="${B}"/>
  <rect x="100" y="482" width="600" height="14" rx="7" fill="#000" opacity=".12"/>
  <rect x="150" y="434" width="140" height="10" rx="3" fill="${STEEL}"/>
  <!-- décor -->
  <rect x="270" y="250" width="320" height="6" rx="3" fill="${m.accent}"/>
  <rect x="360" y="206" width="110" height="26" rx="6" fill="${dark ? '#f2f2ee' : '#0f172a'}"/>
  <circle cx="570" cy="300" r="24" fill="${STEEL}"/><circle cx="570" cy="300" r="10" fill="#6b7280"/>
  ${m.type === 'vintage' ? `<rect x="270" y="214" width="80" height="3" fill="${m.accent}"/><rect x="480" y="214" width="110" height="3" fill="${m.accent}"/>
  <circle cx="570" cy="380" r="34" fill="none" stroke="${m.accent}" stroke-width="3"/>
  <path d="M190 240c20-30 50-30 50 0s-30 30-40 10" fill="none" stroke="${m.accent}" stroke-width="3"/>` : ''}
  ${m.type === 'embroidery' ? `<rect x="528" y="350" width="84" height="56" rx="8" fill="#0f172a"/><rect x="534" y="356" width="72" height="44" rx="5" fill="${BLUE}" opacity=".85"/>
  <path d="M545 388l12-14 10 9 14-18 14 23" fill="none" stroke="#fff" stroke-width="2.5"/>` : ''}
  <!-- fil -->
  ${spool(430, 150, thread)}
  <path d="M430 136 C 330 120, 230 140, 206 200 L206 372" fill="none" stroke="${thread}" stroke-width="2"/>
  <!-- aiguille + pied -->
  <rect x="198" y="372" width="12" height="40" fill="${STEEL}"/>
  <rect x="202" y="410" width="4" height="22" fill="#6b7280"/>
  <rect x="222" y="372" width="9" height="52" fill="${STEEL}"/>
  <rect x="186" y="422" width="60" height="10" rx="4" fill="${STEEL}"/>
  ${m.type === 'embroidery' ? `<ellipse cx="218" cy="436" rx="86" ry="12" fill="none" stroke="#cbd5e1" stroke-width="7"/>` : ''}
  <!-- tissu -->
  <path d="M120 434 L330 434 L322 440 L112 440Z" fill="#e9dfcf"/>`
}

function overlock(m) {
  const B = `url(#body-${m.id})`
  const dark = ['#141414', '#2c3034'].includes(m.color)
  const cols = [m.accent, BLUE, '#f2c14e', '#e2e8f0']
  return `
  <rect x="300" y="88" width="6" height="190" fill="${STEEL}"/>
  <rect x="190" y="86" width="230" height="6" rx="3" fill="${STEEL}"/>
  ${cols.map((c, i) => spool(215 + i * 60, 255, c)).join('')}
  ${cols.map((c, i) => `<path d="M${215 + i * 60} 230 L${215 + i * 60} 92 L${250 + i * 25} 300" fill="none" stroke="${c}" stroke-width="2" opacity=".9"/>`).join('')}
  <rect x="560" y="250" width="40" height="150" rx="16" fill="${dark ? '#1c1c1c' : m.accent}"/>
  <rect x="200" y="280" width="380" height="180" rx="36" fill="${B}"/>
  <rect x="212" y="290" width="10" height="160" rx="5" fill="#fff" opacity=".16"/>
  <path d="M230 330 L390 330 L380 440 L240 440Z" fill="${m.accent}" opacity=".95"/>
  ${[0, 1, 2, 3].map((i) => `<circle cx="${430 + i * 34}" cy="320" r="11" fill="${cols[i]}" stroke="#0f172a" stroke-opacity=".2"/>`).join('')}
  <rect x="430" y="360" width="110" height="24" rx="6" fill="${dark ? '#f2f2ee' : '#0f172a'}"/>
  <rect x="150" y="440" width="500" height="56" rx="16" fill="${B}"/>
  <rect x="150" y="482" width="500" height="14" rx="7" fill="#000" opacity=".12"/>
  <path d="M170 434 L360 434 L352 440 L162 440Z" fill="#e9dfcf"/>`
}

function svg(m) {
  let body
  if (m.type === 'overlock') body = overlock(m)
  else if (m.type === 'industrial')
    body = `<rect x="40" y="470" width="720" height="22" rx="4" fill="url(#wood)"/>
    <rect x="80" y="492" width="10" height="90" fill="#3a3f47"/><rect x="710" y="492" width="10" height="90" fill="#3a3f47"/>
    <rect x="470" y="492" width="70" height="56" rx="20" fill="#3a3f47"/>
    <g transform="translate(70 22) scale(.86)">${armMachine(m)}</g>`
  else if (m.type === 'mini') body = `<g transform="translate(80 70) scale(.8)">${armMachine(m)}</g>`
  else body = armMachine(m)
  const floor = m.type === 'industrial' ? 586 : 506
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" role="img" aria-label="${m.name.fr}">
${defs(m.id, m.color)}
<ellipse cx="400" cy="${floor}" rx="340" ry="22" fill="url(#shadow)"/>
${body}
</svg>`
}

mkdirSync('public/machines', { recursive: true })
for (const m of machines) writeFileSync(`public/machines/${m.id}.svg`, svg(m))
console.log(`${machines.length} images générées dans public/machines/`)
