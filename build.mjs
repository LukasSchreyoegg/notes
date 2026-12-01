// Baut die Notes-Seiten (lukasschreyoegg.github.io/notes) aus dem Obsidian-Ordner content/.
// Aufruf: node build.mjs  →  Ergebnis in public/
import fs from 'node:fs';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import texmath from 'markdown-it-texmath';
import katex from 'katex';

const SRC = 'content';
const OUT = 'public';
const BASE = '/notes';
const IMG_DIR = '_bilder';

// ---------------------------------------------------------------- Fächer und Vorlesungen
const SUBJECTS = {
  la: { de: 'Lineare Algebra', en: 'Linear algebra', color: '#86B892', tint: '#E3F0E5', sem: '1', href: `${BASE}/lineare-algebra/` },
  ana: { de: 'Analysis', en: 'Analysis', color: '#2F6B3E', tint: '#D8E8DB', sem: '1–2', href: `${BASE}/analysis/` },
  ex: { de: 'Experimental\u00ADphysik', en: 'Experimental physics', color: '#C27A3A', tint: '#F6E3D0', sem: '1–2', href: `${BASE}/experimentalphysik/` },
  th: { de: 'Theoretische Physik', en: 'Theoretical physics', color: '#4A6FA5', tint: '#DFE7F3', sem: '2–3', href: `${BASE}/theoretische-physik/` }
};

const COURSES = [
  { key: 'lineare-algebra', folder: 'Lineare Algebra', subj: 'la', dot: '#86B892', tint: '#E3F0E5',
    de: 'Lineare Algebra', en: 'Linear algebra', ledeDe: 'Semester 1.', ledeEn: 'Semester 1.',
    back: `${BASE}/`, backDe: 'Notizen', backEn: 'Notes',
    viz: { href: '/linear-algebra-visualizations/', lock: 'linearAlgebra', de: 'Zu Linearer Algebra gibt es interaktive Visualisierungen.', en: 'Linear algebra comes with interactive visualizations.', toDe: 'Zu den Visualisierungen', toEn: 'To the visualizations' } },
  { key: 'analysis-1', folder: 'Analysis 1 - Eindimensionale Analysis', subj: 'ana', dot: '#2F6B3E', tint: '#D8E8DB',
    de: 'Analysis 1', en: 'Analysis 1', ledeDe: 'Semester 1 · Eine Variable.', ledeEn: 'Semester 1 · One variable.',
    back: `${BASE}/analysis/`, backDe: 'Analysis', backEn: 'Analysis' },
  { key: 'analysis-2', folder: 'Analysis 2 - Mehrdimensionale Analysis', subj: 'ana', dot: '#2F6B3E', tint: '#E3F0E5',
    de: 'Analysis 2', en: 'Analysis 2', ledeDe: 'Semester 2 · Mehrere Variablen.', ledeEn: 'Semester 2 · Several variables.',
    back: `${BASE}/analysis/`, backDe: 'Analysis', backEn: 'Analysis' },
  { key: 'experimentalphysik-1', folder: 'Experimentalphysik 1 - Mechanik', subj: 'ex', dot: '#C27A3A', tint: '#F6E3D0',
    de: 'Experimentalphysik 1', en: 'Experimental Physics 1', ledeDe: 'Semester 1 · Mechanik.', ledeEn: 'Semester 1 · Mechanics.',
    back: `${BASE}/experimentalphysik/`, backDe: 'Experimentalphysik', backEn: 'Experimental physics' },
  { key: 'experimentalphysik-2', folder: 'Experimentalphysik 2 - Elektrodynamik', subj: 'ex', dot: '#C27A3A', tint: '#F8ECD9',
    de: 'Experimentalphysik 2', en: 'Experimental Physics 2', ledeDe: 'Semester 2 · Elektrizität und Magnetismus.', ledeEn: 'Semester 2 · Electricity and magnetism.',
    back: `${BASE}/experimentalphysik/`, backDe: 'Experimentalphysik', backEn: 'Experimental physics' },
  { key: 'theoretische-physik-1', folder: 'Theoretische Physik 1 - Mechanik', subj: 'th', dot: '#4A6FA5', tint: '#DFE7F3',
    de: 'Theoretische Physik 1', en: 'Theoretical Physics 1', ledeDe: 'Semester 2 · Mechanik.', ledeEn: 'Semester 2 · Mechanics.',
    back: `${BASE}/theoretische-physik/`, backDe: 'Theoretische Physik', backEn: 'Theoretical physics' },
  { key: 'theoretische-physik-2', folder: null, subj: 'th', dot: '#4A6FA5', tint: '#E8EEF8',
    de: 'Theoretische Physik 2', en: 'Theoretical Physics 2', ledeDe: 'Semester 3 · Läuft dieses Semester.', ledeEn: 'Semester 3 · Running this semester.',
    back: `${BASE}/theoretische-physik/`, backDe: 'Theoretische Physik', backEn: 'Theoretical physics',
    emptyDe: 'Diese Notizen schreibe ich während des Semesters. Die ersten erscheinen bald hier.',
    emptyEn: 'I am writing these notes during the semester. The first ones will appear here soon.' }
];

// ---------------------------------------------------------------- Hilfsfunktionen
const nfc = (s) => s.normalize('NFC');
const slug = (s) => nfc(s).toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const write = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); };
const collator = new Intl.Collator('de');

// ---------------------------------------------------------------- Notizen einlesen
function parseNote(file) {
  let raw = nfc(fs.readFileSync(file, 'utf8')).replace(/\r\n/g, '\n');
  const fm = {};
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (m) {
    raw = raw.slice(m[0].length);
    for (const line of m[1].split('\n')) {
      const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/);
      if (!kv) continue;
      let v = kv[2].trim();
      if (v.startsWith('[') && v.endsWith(']')) v = v.slice(1, -1).split(',').map((x) => x.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
      else v = v.replace(/^["']|["']$/g, '');
      fm[kv[1]] = v;
    }
  }
  const h1 = raw.match(/^#\s+(.+)\n?/m);
  let title = path.basename(file, '.md');
  if (h1) { title = h1[1].trim(); raw = raw.replace(h1[0], ''); }
  return { fm, title, body: raw.trim() + '\n' };
}

// $…$ in Titeln: als Klartext (Listen, Seitentitel) oder mit KaTeX (Überschrift)
function plain(t) {
  return t.replace(/\$([^$]+)\$/g, (_, m) => m
    .replace(/\\mathbb\s*\{?R\}?/g, 'ℝ').replace(/\\mathbb\s*\{?C\}?/g, 'ℂ').replace(/\\mathbb\s*\{?N\}?/g, 'ℕ')
    .replace(/\^n/g, 'ⁿ').replace(/\^2/g, '²').replace(/\^3/g, '³')
    .replace(/\\neq?(?![a-zA-Z])\s*/g, ' ≠ ').replace(/\\le(q)?\s*/g, ' ≤ ').replace(/\\ge(q)?\s*/g, ' ≥ ').replace(/\\to\s*/g, ' → ').replace(/\\in\s*/g, ' ∈ ')
    .replace(/\\(det|dim|ker|rank|sin|cos|exp|ln)\b\s*/g, '$1 ').replace(/\\[a-zA-Z]+\s*/g, '').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim());
}
function rich(t) {
  return t.split(/(\$[^$]+\$)/).map((part) => part.startsWith('$') && part.endsWith('$') && part.length > 2
    ? katex.renderToString(part.slice(1, -1), { throwOnError: false, output: 'html', strict: 'ignore' }) : esc(part)).join('');
}

function splitTitle(t) {
  const m = t.match(/^(.*?)\s*\(([^()]+)\)\s*$/);
  return m ? { main: m[1], en: m[2] } : { main: t, en: '' };
}

const notes = [];          // alle Notizen
const byName = new Map();  // Dateiname / Alias (klein) → Notiz

for (const course of COURSES) {
  course.chapters = [];
  course.extra = [];       // Überblick und Zusammenhänge
  course.notes = [];
  if (!course.folder) continue;
  const root = path.join(SRC, course.folder);
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const name = nfc(entry.name);
    if (entry.isDirectory()) {
      const cm = name.match(/^(\d+)\s*-\s*(.+)$/);
      const chapter = { num: cm ? cm[1] : '', name: cm ? cm[2] : name, id: 'k' + (cm ? cm[1] : slug(name)), notes: [] };
      for (const f of fs.readdirSync(path.join(root, entry.name))) {
        if (!f.endsWith('.md')) continue;
        chapter.notes.push(addNote(path.join(root, entry.name, f), course, chapter));
      }
      course.chapters.push(chapter);
    } else if (name.endsWith('.md')) {
      const n = addNote(path.join(root, entry.name), course, null);
      n.kind = /Überblick/.test(n.name) ? 'overview' : 'connection';
      course.extra.push(n);
    }
  }
  course.chapters.sort((a, b) => collator.compare(a.num + a.name, b.num + b.name));
}

function addNote(file, course, chapter) {
  const { fm, title, body } = parseNote(file);
  const name = nfc(path.basename(file, '.md'));
  const t = splitTitle(title);
  const n = { name, file, course, chapter, title, main: plain(t.main), mainRaw: t.main, en: plain(t.en), body, aliases: fm.aliases || [], kind: 'note', slug: slug(name), links: new Set(), backlinks: new Set() };
  n.url = `${BASE}/${course.key}/${n.slug}/`;
  notes.push(n);
  course.notes.push(n);
  for (const k of [name, ...n.aliases]) {
    const key = nfc(k).toLowerCase();
    if (!byName.has(key)) byName.set(key, n);
  }
  return n;
}

// Reihenfolge im Kapitel: wie im Überblick der Vorlesung verlinkt, sonst alphabetisch
for (const course of COURSES) {
  const overview = course.extra.find((n) => n.kind === 'overview');
  const order = new Map();
  if (overview) {
    let i = 0;
    for (const m of overview.body.matchAll(/\[\[([^\]|#]+)/g)) {
      const key = nfc(m[1]).trim().toLowerCase();
      if (!order.has(key)) order.set(key, i++);
    }
  }
  const rank = (n) => (order.has(n.name.toLowerCase()) ? order.get(n.name.toLowerCase()) : 1e6);
  for (const ch of course.chapters) ch.notes.sort((a, b) => rank(a) - rank(b) || collator.compare(a.main, b.main));
  course.extra.sort((a, b) => (a.kind === b.kind ? collator.compare(a.main, b.main) : a.kind === 'overview' ? -1 : 1));
}

// ---------------------------------------------------------------- Englische Fassungen (content/English, gleiche Struktur und Dateinamen)
const EN_ROOT = path.join(SRC, 'English');
const enFiles = new Map();
(function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.md')) enFiles.set(nfc(path.relative(EN_ROOT, p)), p);
  }
})(EN_ROOT);
// Kapitelnamen, die im englischen Frontmatter noch deutsch sind
const CHAPTER_EN = {
  'Differentialrechnung': 'Differential calculus', 'Kurvenintegrale und Vektoranalysis': 'Line integrals and vector analysis',
  'Umkehrsatz und Untermannigfaltigkeiten': 'Inverse function theorem and submanifolds', 'DGL und Variationsrechnung': 'ODEs and calculus of variations',
  'Grundlagen': 'Fundamentals', 'Kinematik': 'Kinematics', 'Dynamik': 'Dynamics', 'Arbeit und Energie': 'Work and energy',
  'Impuls und Stöße': 'Momentum and collisions', 'Starrer Körper': 'Rigid bodies', 'Schwingungen': 'Oscillations', 'Wellen': 'Waves',
  'Hydromechanik': 'Fluid mechanics', 'Thermodynamik': 'Thermodynamics', 'Elektrostatik': 'Electrostatics', 'Elektrischer Strom': 'Electric current',
  'Magnetostatik': 'Magnetostatics', 'Spezielle Relativitätstheorie': 'Special relativity', 'Zeitabhängige Felder': 'Time-dependent fields',
  'Wechselstrom': 'Alternating current', 'Elektromagnetische Schwingungen': 'Electromagnetic oscillations', 'Elektromagnetische Wellen': 'Electromagnetic waves',
  'Grundbegriffe': 'Basic concepts', 'Newtonsche Dynamik': 'Newtonian dynamics', 'Lagrange-Mechanik': 'Lagrangian mechanics',
  'Zweikörperproblem': 'Two-body problem', 'Kleine Schwingungen': 'Small oscillations', 'Hamilton-Mechanik': 'Hamiltonian mechanics',
  'Mechanik der Kontinua': 'Continuum mechanics'
};
const missingEn = [];
for (const n of notes) {
  const f = enFiles.get(nfc(path.relative(SRC, n.file)));
  if (!f) { missingEn.push(n.name); continue; }
  const { fm, title, body } = parseNote(f);
  const t = splitTitle(title);
  n.hasEn = true; n.enRaw = t.main; n.enMain = plain(t.main); n.enBody = body;
  n.enKapitel = typeof fm.kapitel === 'string' ? fm.kapitel : '';
}
for (const n of notes) if (!n.hasEn) { n.enMain = n.main; n.enRaw = n.mainRaw; }
// englische Kapitelnamen aus dem Frontmatter (kapitel: "04 - Determinants")
for (const c of COURSES) for (const ch of c.chapters) {
  const cnt = new Map();
  for (const n of ch.notes) { const m = (n.enKapitel || '').match(/^\s*\d+\s*-\s*(.+)$/); if (m) cnt.set(m[1].trim(), (cnt.get(m[1].trim()) || 0) + 1); }
  ch.en = [...cnt.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || ch.name;
  if (ch.en === ch.name && CHAPTER_EN[ch.name]) ch.en = CHAPTER_EN[ch.name];
}

// ---------------------------------------------------------------- Markdown → HTML
const md = new MarkdownIt({ html: true, breaks: true, linkify: false, typographer: false });
md.use(texmath, { engine: katex, delimiters: 'dollars', katexOptions: { throwOnError: false, output: 'html', strict: 'ignore' } });

const unresolved = [];

function resolve(target) {
  const t = nfc(target).trim();
  return byName.get(t.toLowerCase()) || byName.get(t.split('/').pop().toLowerCase());
}

function preprocess(note, body, track) {
  let s = body;
  // In Tabellenzeilen | innerhalb von $…$ schützen (sonst zerlegt der Tabellen-Parser die Formel)
  s = s.split('\n').map((line) => {
    if (!/^\s*\|/.test(line)) return line;
    return line.replace(/\$[^$]+\$/g, (mm) => mm.replace(/\\\|/g, '\\Vert ').replace(/\|/g, '\\vert '));
  }).join('\n');
  // Bilder
  s = s.replace(/!\[\[([^\]|]+?)(?:\|[^\]]*)?\]\]/g, (_, f) => `\n\n<figure><img src="${BASE}/bilder/${encodeURI(f.trim())}" alt="" loading="lazy"></figure>\n\n`);
  // Wikilinks
  s = s.replace(/\[\[([^\]|#]+)(#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (_, target, hash, label) => {
    const text = (label || target).trim();
    const t = resolve(target);
    if (!t) { unresolved.push(`${track ? '' : '[EN] '}${note.name} → ${target}`); return text; }
    if (track && t !== note) { note.links.add(t); t.backlinks.add(note); }
    const h = hash && hash.length > 1 ? '#' + slug(hash.slice(1)) : '';
    return `<a class="wl" href="${t.url}${h}">${text}</a>`;
  });
  return s;
}

function render(note, body, track, idPrefix) {
  let html = md.render(preprocess(note, body, track));
  const toc = [];
  html = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, lvl, inner) => {
    const text = inner.replace(/<[^>]+>/g, '').trim();
    const id = idPrefix + (slug(text) || 'abschnitt');
    if (lvl === '2') toc.push({ id, text });
    return `<h${lvl} id="${id}">${inner}</h${lvl}>`;
  });
  html = html.replace(/<table>/g, '<div class="tbl"><table>').replace(/<\/table>/g, '</table></div>');
  // Bilder nicht in <p> einwickeln
  html = html.replace(/<p>\s*(<figure>[\s\S]*?<\/figure>)\s*<\/p>/g, '$1');
  return { html, toc };
}

for (const n of notes) {
  Object.assign(n, render(n, n.body, true, ''));
  if (n.hasEn) { const r = render(n, n.enBody, false, 'en-'); n.enHtml = r.html; n.enToc = r.toc; }
}

// ---------------------------------------------------------------- gemeinsame Bausteine
const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet">';

const BASE_CSS = `body{margin:0}
a{color:inherit;text-decoration:none}
@keyframes fadeUp{from{transform:translateY(18px);opacity:0}to{transform:none;opacity:1}}
@keyframes swing{from{transform:rotate(-28deg)}to{transform:rotate(28deg)}}
@keyframes flow{to{stroke-dashoffset:-40}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes scroll{to{transform:translateX(-48px)}}
@keyframes grow{from{transform:scaleX(.05)}to{transform:scaleX(1)}}
.fade{animation:fadeUp .8s cubic-bezier(.2,.8,.2,1) both}
.tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
@media (max-width:820px){.tiles{grid-template-columns:minmax(0,1fr)}}
.tile{transition:transform .6s cubic-bezier(.2,.8,.2,1),box-shadow .6s ease}
.tile:hover,.tile:focus-visible{transform:translateY(-8px) scale(1.015);box-shadow:0 26px 50px -22px rgba(20,30,20,.5)}
.tile:focus-visible,.row:focus-visible{outline:3px solid #1D1D1B;outline-offset:3px}
.ani{animation-play-state:paused!important}.tile:hover .ani,.tile:focus-visible .ani{animation-play-state:running!important}
.a-swing{transform-origin:65px 14px;animation:swing 1.1s ease-in-out infinite alternate}.a-flow{animation:flow 1.6s linear infinite}.a-spin{transform-origin:65px 65px;animation:spin 3s linear infinite}.a-scroll{animation:scroll 1.2s linear infinite}.a-grow{transform-box:fill-box;transform-origin:left center;animation:grow 1.6s ease-in-out infinite alternate}
.row{transition:padding-left .45s cubic-bezier(.2,.8,.2,1),background-color .45s}.row:hover{padding-left:20px!important;background-color:var(--tint)}
.arrow{display:inline-block;transition:transform .5s cubic-bezier(.2,.8,.2,1)}.tile:hover .arrow,.lnk:hover .arrow,.row:hover .arrow,.card:hover .arrow,.pn:hover .arrow{transform:translateX(8px)}
.knob{transition:left .45s cubic-bezier(.2,.8,.2,1)}
.rows2{columns:2;column-gap:8px}.rows2 .row{break-inside:avoid}@media (max-width:820px){.rows2{columns:1}}
@media (max-width:640px){h1.big{font-size:40px!important}}
@media (prefers-reduced-motion:reduce){.ani,.fade{animation:none!important}}`;

function head({ title, desc, css = '', extra = '' }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${FONTS}
${extra}
<style>
${BASE_CSS}
${css}
</style>
<style>
.locked{cursor:default;border:1.5px dashed currentColor!important;opacity:.6;filter:saturate(.55)}
.locked .ani{animation:none!important}
</style>
</head>`;
}

const LANG_BTN = `<button type="button" onClick="{{toggleLang}}" aria-label="{{t.langLabel}}" style="position: relative; width: 96px; height: 44px; border-radius: 999px; border: 1px solid rgba(29,29,27,.2); background: rgba(255,255,255,.6); cursor: pointer; padding: 0; font-family: Inter, system-ui, sans-serif">
<span class="knob" aria-hidden="true" style="position: absolute; top: 3px; left: {{knobLeft}}; width: 44px; height: 36px; border-radius: 999px; background: #1D1D1B"></span>
<span style="position: absolute; left: 0; top: 0; width: 48px; height: 42px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 600; color: {{enColor}}; transition: color .45s">EN</span>
<span style="position: absolute; right: 0; top: 0; width: 48px; height: 42px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 600; color: {{deColor}}; transition: color .45s">DE</span>
</button>
<a data-cv href="/cv.pdf" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; height: 44px; box-sizing: border-box; padding: 0 22px; border-radius: 999px; background: #1D1D1B; color: #FFFFFF; font-size: 14px; font-weight: 500">{{t.cv}}</a>`;

const HEADER = (backHref, backText) => `<header style="display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 20px 0">
<a href="${backHref}" style="font-family: Newsreader, Georgia, serif; font-size: 20px">← ${backText}</a>
<div style="display: flex; align-items: center; gap: 12px">
${LANG_BTN}
</div>
</header>`;

const GUARANTEE = `<p style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; margin: 0 0 16px; padding: 12px 18px; border-radius: 16px; background: rgba(63,122,78,.1); font-size: 13px; color: #2C2A26"><span><b style="font-weight: 600">{{t.noGuarantee}}</b> {{t.feedback}}</span><a href="mailto:lukas.schreyoegg@tum.de?subject=Notes%20feedback" style="font-weight: 600; color: #2F6B3E; text-decoration: underline">{{t.mailBtn}}</a></p>`;

const FOOTER = `<footer style="display: flex; justify-content: flex-end; gap: 20px; margin-top: auto; padding: 14px 0 18px; border-top: 1px solid rgba(29,29,27,.1); font-size: 13px">
<a href="https://github.com/LukasSchreyoegg" style="text-decoration: underline">GitHub</a>
<a href="mailto:lukas.schreyoegg@tum.de" style="text-decoration: underline">lukas.schreyoegg@tum.de</a>
</footer>`;

const COMMON_T = {
  en: { noGuarantee: 'No guarantee of correctness.', feedback: 'Student notes, revised with AI support, not official course material. Found a mistake or an improvement?', mailBtn: 'Email me', cv: 'CV', langLabel: 'Switch language to German', soon: 'Coming soon' },
  de: { noGuarantee: 'Keine Garantie für Richtigkeit.', feedback: 'Studentische Notizen, mit KI-Unterstützung überarbeitet, keine offiziellen Unterlagen. Fehler oder Verbesserung gefunden?', mailBtn: 'Schreib mir', cv: 'Lebenslauf', langLabel: 'Sprache auf Englisch umstellen', soon: 'Demnächst' }
};

const SHELL_OPEN = `<div style="min-height: 100vh; background: #EEF4EE; color: #1D1D1B; font-family: Inter, system-ui, sans-serif; line-height: 1.6">
<div style="max-width: 1120px; min-height: 100vh; box-sizing: border-box; margin: 0 auto; padding: 0 28px; display: flex; flex-direction: column">`;
const SHELL_CLOSE = `</div>
</div>`;

// Fix: Lebenslauf-Pfade aus config.js sind relativ zur Startseite
const CV_FIX = `<script>(function(){var s=window.SITE=window.SITE||{};var c=s.cv||{en:'cv.pdf',de:'cv-de.pdf'};s.cv={en:'/'+String(c.en).replace(/^\\/+/,''),de:'/'+String(c.de||c.en).replace(/^\\/+/,'')};})();</script>`;

const LANG_VALS = `knobLeft: de ? '49px' : '3px',
      enColor: de ? '#1D1D1B' : '#FFFFFF',
      deColor: de ? '#FFFFFF' : '#1D1D1B',
      toggleLang: () => this.setState({ lang: de ? 'en' : 'de' })`;

function dcPage({ title, desc, css, template, logic }) {
  return `${head({ title, desc, css })}
<body>
<template id="dc-template">
${SHELL_OPEN}
${template}
${SHELL_CLOSE}
</template>
<div id="dc-root"></div>
<script src="/config.js"></script>
${CV_FIX}
<script src="/dc.js"></script>
<script>
${logic}
DC.mount(Component, {});
</script>
</body>
</html>
`;
}

// ---------------------------------------------------------------- Startseite der Notes (Übersicht + Graph)
const SHORT = { 'experimentalphysik-1': ['ExPhy 1', 'ExPhy 1'], 'experimentalphysik-2': ['ExPhy 2', 'ExPhy 2'], 'theoretische-physik-1': ['Theo 1', 'Theo 1'] };
function buildGraph() {
  // Jeder Punkt eine Notiz, jede Linie ein Verweis. Jedes Fach in seinem Feld (wie im Canvas).
  // Feld je Vorlesung (Ellipse): Analysis oben links, Lineare Algebra unten links, Experimentalphysik oben rechts, Theorie unten rechts
  const ELL = { 'analysis-1': [140, 125, 105, 82], 'analysis-2': [350, 125, 95, 82], 'lineare-algebra': [245, 345, 150, 68],
    'experimentalphysik-1': [650, 125, 110, 82], 'experimentalphysik-2': [868, 125, 105, 82], 'theoretische-physik-1': [755, 345, 170, 68] };
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const idx = new Map(notes.map((n, i) => [n, i]));
  const N = notes.map((n) => {
    const [cx, cy, rx, ry] = ELL[n.course.key];
    const a = rnd() * 2 * Math.PI, r = Math.sqrt(rnd());
    return { n, s: n.course.subj, e: ELL[n.course.key], x: cx + r * rx * Math.cos(a), y: cy + r * ry * Math.sin(a), deg: n.links.size + n.backlinks.size };
  });
  const E = []; const seen = new Set();
  for (const n of notes) for (const t of n.links) {
    const a = idx.get(n), b = idx.get(t); const k = a < b ? a + '|' + b : b + '|' + a;
    if (!seen.has(k)) { seen.add(k); E.push([a, b]); }
  }
  for (let it = 0; it < 500; it++) {
    const cool = 1 - it / 500;
    const fx = new Float64Array(N.length), fy = new Float64Array(N.length);
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) {
      const dx = N[i].x - N[j].x, dy = N[i].y - N[j].y; const d2 = Math.max(dx * dx + dy * dy, 4);
      if (d2 > 6400) continue;
      const d = Math.sqrt(d2); const f = 420 / d2;
      fx[i] += f * dx / d; fy[i] += f * dy / d; fx[j] -= f * dx / d; fy[j] -= f * dy / d;
    }
    for (const [a, b] of E) {
      if (N[a].n.course !== N[b].n.course || N[a].n.kind !== 'note' || N[b].n.kind !== 'note') continue;
      const dx = N[b].x - N[a].x, dy = N[b].y - N[a].y; const d = Math.sqrt(dx * dx + dy * dy) || 1;
      const f = 0.01 * (d - 30);
      fx[a] += f * dx / d; fy[a] += f * dy / d; fx[b] -= f * dx / d; fy[b] -= f * dy / d;
    }
    for (let i = 0; i < N.length; i++) {
      const [cx, cy, rx, ry] = N[i].e;
      const g = N[i].n.kind === 'note' ? 0.003 : 0.2; fx[i] += g * (cx - N[i].x); fy[i] += g * (cy - N[i].y);
      const m = 3 * cool + 0.2;
      let x = N[i].x + Math.max(-m, Math.min(m, fx[i])), y = N[i].y + Math.max(-m, Math.min(m, fy[i]));
      const q = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      if (q > 1) { const k = 1 / Math.sqrt(q); x = cx + (x - cx) * k; y = cy + (y - cy) * k; }
      N[i].x = x; N[i].y = y;
    }
  }
  const nodes = N.map((x, i) => ({ id: i, s: x.s, label: x.n.main, labelEn: x.n.enMain, x: +x.x.toFixed(1), y: +x.y.toFixed(1),
    r: x.n.kind === 'overview' ? 8 : +(2.6 + Math.sqrt(x.deg) * 0.75).toFixed(1), href: x.n.url,
    course: x.n.kind === 'overview' ? { de: SHORT[x.n.course.key] ? SHORT[x.n.course.key][0] : x.n.course.de, en: SHORT[x.n.course.key] ? SHORT[x.n.course.key][1] : x.n.course.en, ly: +(x.e[1] - x.e[3] - 10).toFixed(1), lx: x.e[0] } : null }));
  return { nodes, edges: E };
}

function buildIndex() {
  const graph = buildGraph();
  const css = `.split{display:flex;flex-wrap:wrap;gap:20px;align-items:stretch}
@media (max-height:830px) and (min-width:821px){.sub{display:none!important}}
.subj{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:1fr;gap:16px}
@media (max-width:820px){.subj{grid-template-columns:minmax(0,1fr)}}
.card{transition:transform .6s cubic-bezier(.2,.8,.2,1),box-shadow .6s ease,background-color .6s}
.card:hover,.card:focus-visible{transform:translateY(-6px);box-shadow:0 22px 44px -24px rgba(20,50,30,.5);background-color:var(--tint)!important}
.card:focus-visible{outline:3px solid #1D1D1B;outline-offset:4px}
.pill{transition:background-color .35s,color .35s,border-color .35s}
.gn{cursor:pointer}.gn circle,.gn text,.ge{transition:opacity .35s ease,stroke-width .35s}
.gn text{paint-order:stroke;stroke:#FFFFFF;stroke-width:4px;stroke-linejoin:round}`;
  const template = `${HEADER('/', 'Lukas Schreyögg')}

<section class="fade" style="padding: 4px 0 16px; max-width: 900px">
<p style="margin: 0 0 16px; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; color: #2F6B3E; font-weight: 600">{{t.kicker}}</p>
<h1 class="big" style="margin: 0; font-family: Newsreader, Georgia, serif; font-weight: 400; font-size: 52px; line-height: 1.04; letter-spacing: -0.02em">{{t.title}}</h1>
<p class="sub" style="margin: 10px 0 0; font-size: 16px; color: #2C2A26">{{t.lede}}</p>
</section>

<div class="fade" role="group" aria-label="{{t.filterLabel}}" style="display: flex; flex-wrap: wrap; gap: 10px; padding-bottom: 16px; animation-delay: .1s">
<sc-for list="{{pills}}" as="p">
<button type="button" class="pill" onClick="{{p.pick}}" aria-pressed="{{p.pressed}}" style="display: inline-flex; align-items: center; gap: 10px; height: 44px; padding: 0 18px; border-radius: 999px; border: 1.5px solid {{p.border}}; background: {{p.bg}}; color: {{p.fg}}; font-family: Inter, system-ui, sans-serif; font-size: 14px; font-weight: 500; cursor: pointer">
<span aria-hidden="true" style="width: 10px; height: 10px; border-radius: 999px; background: {{p.dot}}"></span>{{p.label}}
</button>
</sc-for>
</div>

<div class="split">
<section class="fade" style="flex: 1 1 560px; min-width: 0; background: rgba(255,255,255,.75); border-radius: 32px; padding: 22px 22px 10px; animation-delay: .2s">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 8px 24px; padding: 0 8px">
<h2 style="margin: 0; font-family: Newsreader, Georgia, serif; font-weight: 400; font-size: 32px">{{t.overview}}</h2>
<p style="margin: 0; font-size: 14px; color: #45423C">{{t.overviewHint}}</p>
</div>
<svg width="1000" height="430" viewBox="0 0 1000 430" role="img" aria-label="{{t.graphLabel}}" style="display: block; width: 100%; height: auto">
<sc-for list="{{edges}}" as="e">
<line class="ge" x1="{{e.x1}}" y1="{{e.y1}}" x2="{{e.x2}}" y2="{{e.y2}}" stroke="#2C3A30" stroke-width="{{e.w}}" opacity="{{e.op}}" stroke-linecap="round"></line>
</sc-for>
<sc-for list="{{nodes}}" as="n">
<a class="gn" href="{{n.href}}" onMouseEnter="{{n.enter}}" onMouseLeave="{{n.leave}}" onFocus="{{n.enter}}" onBlur="{{n.leave}}">
<title>{{n.label}}</title>
<circle cx="{{n.x}}" cy="{{n.y}}" r="{{n.r}}" fill="{{n.color}}" opacity="{{n.op}}"></circle>
</a>
</sc-for>
<sc-for list="{{labels}}" as="l">
<text x="{{l.x}}" y="{{l.y}}" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="19" font-weight="{{l.fw}}" fill="#1D1D1B" opacity="{{l.op}}" style="pointer-events: none; paint-order: stroke; stroke: #FFFFFF; stroke-width: 4px; stroke-linejoin: round">{{l.label}}</text>
</sc-for>
</svg>
</section>

<nav class="subj" aria-label="{{t.subjLabel}}" style="flex: 1 1 360px; min-width: 0">
<sc-for list="{{subjects}}" as="s">
<a class="card fade" href="{{s.href}}" style="--tint: {{s.tint}}; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; min-height: 0; box-sizing: border-box; background-color: #FFFFFF; border-radius: 26px; padding: 22px; animation-delay: {{s.delay}}">
<span style="display: flex; justify-content: space-between; align-items: center; gap: 12px">
<span aria-hidden="true" style="width: 16px; height: 16px; border-radius: 999px; background: {{s.color}}"></span>
<span style="font-size: 13px; color: #45423C">{{s.sem}}</span>
</span>
<span style="display: block">
<span style="display: block; font-family: Newsreader, Georgia, serif; font-size: 26px; line-height: 1.1">{{s.name}}</span>
<span style="display: block; margin-top: 6px; font-size: 13px; color: #45423C">{{s.count}}</span>
<span style="display: block; margin-top: 10px; font-size: 15px; font-weight: 500">{{t.open}} <span class="arrow" aria-hidden="true" style="color: {{s.color}}">→</span></span>
</span>
</a>
</sc-for>
</nav>
</div>

<div style="height: 16px"></div>
${GUARANTEE}

${FOOTER}`;

  const counts = {};
  for (const c of COURSES) counts[c.subj] = (counts[c.subj] || 0) + c.notes.length;
  const logic = `const S = ${json(Object.fromEntries(Object.entries(SUBJECTS).map(([k, v]) => [k, { ...v, count: counts[k] || 0 }])))};
const G = ${json(graph)};
const TT = ${json({
    en: { ...COMMON_T.en, kicker: 'Notes', title: 'The picture first, then the formula.',
      lede: 'My notes from the first and second semester at TUM, for first- and second-year students: intuition, a clean derivation, a typical exercise and the mistakes people actually make.',
      filterLabel: 'Filter by subject', overview: 'Overview', overviewHint: 'Each dot is a note, each line a link. Hover over a dot.',
      graphLabel: 'Graph of all notes and their links, coloured by subject', subjLabel: 'Notes by subject', open: 'Open', notes: 'notes', all: 'All subjects' },
    de: { ...COMMON_T.de, kicker: 'Notizen', title: 'Erst das Bild, dann die Formel.',
      lede: 'Meine Notizen aus dem ersten und zweiten Semester an der TUM, für Erst- und Zweitsemester: Intuition, saubere Herleitung, typische Aufgabe und die Fehler, die man wirklich macht.',
      filterLabel: 'Nach Fach filtern', overview: 'Gesamtübersicht', overviewHint: 'Jeder Punkt ist eine Notiz, jede Linie ein Verweis. Fahr über einen Punkt.',
      graphLabel: 'Graph aller Notizen und ihrer Verweise, farbig nach Fach', subjLabel: 'Notizen nach Fach', open: 'Öffnen', notes: 'Notizen', all: 'Alle Fächer' }
  })};
class Component extends DCLogic {
  renderVals() {
    const de = (this.state.lang || 'en') === 'de';
    const t = de ? TT.de : TT.en;
    const subj = this.state.subj || 'all';
    const hov = this.state.hov === undefined ? null : this.state.hov;
    const nb = new Set(); if (hov !== null) { nb.add(hov); G.edges.forEach(([a, b]) => { if (a === hov) nb.add(b); if (b === hov) nb.add(a); }); }
    const inS = (i) => subj === 'all' || G.nodes[i].s === subj;
    const nodes = G.nodes.map((n) => {
      const on = inS(n.id) && (hov === null || nb.has(n.id));
      return { href: n.href, label: de ? n.label : n.labelEn, x: n.x, y: n.y, r: hov === n.id ? n.r + 2 : n.r, color: S[n.s].color, op: on ? 1 : 0.15,
        enter: () => this.setState({ hov: n.id }), leave: () => this.setState({ hov: null }) };
    });
    const labels = [];
    if (hov !== null) { const n = G.nodes[hov]; labels.push({ label: de ? n.label : n.labelEn, x: n.x, y: (n.y - n.r - 9).toFixed(1), fw: 600, op: 1 }); }
    else G.nodes.forEach((n) => { if (n.course && inS(n.id)) labels.push({ label: n.course[de ? 'de' : 'en'], x: n.course.lx, y: n.course.ly, fw: 600, op: 1 }); });
    const edges = G.edges.map(([a, b]) => {
      const pa = G.nodes[a], pb = G.nodes[b];
      let op = 0.16, w = 0.8;
      if (hov !== null) { const touch = a === hov || b === hov; op = touch ? 0.8 : 0.03; w = touch ? 1.6 : 0.8; }
      else if (subj !== 'all') { const ia = inS(a), ib = inS(b); op = ia && ib ? 0.3 : (ia || ib ? 0.12 : 0.03); }
      return { x1: pa.x, y1: pa.y, x2: pb.x, y2: pb.y, op, w };
    });
    const ids = ['all', 'la', 'ana', 'ex', 'th'];
    const pills = ids.map((id) => {
      const act = subj === id;
      const label = id === 'all' ? t.all : S[id][de ? 'de' : 'en'];
      const dot = id === 'all' ? (act ? '#FFFFFF' : '#1D1D1B') : S[id].color;
      return { label, dot, pressed: act ? 'true' : 'false', bg: act ? '#1D1D1B' : 'rgba(255,255,255,.7)', fg: act ? '#FFFFFF' : '#1D1D1B', border: act ? '#1D1D1B' : 'rgba(29,29,27,.18)',
        pick: () => this.setState({ subj: id, hov: null }) };
    });
    const subjects = ['la', 'ana', 'ex', 'th'].filter((k) => subj === 'all' || subj === k).map((k, i) => ({
      href: S[k].href, name: S[k][de ? 'de' : 'en'], color: S[k].color, tint: S[k].tint, delay: (0.25 + i * 0.08) + 's',
      sem: 'Semester ' + S[k].sem, count: S[k].count + ' ' + t.notes }));
    return { t, pills, nodes, labels, edges, subjects,
      ${LANG_VALS} };
  }
}`;
  write(path.join(OUT, 'index.html'), dcPage({ title: 'Notes · Lukas Schreyögg', desc: 'Student notes on the first two semesters of physics at TUM.', css, template, logic }));
}

// ---------------------------------------------------------------- Fachseiten (2. Ebene)
const SUBJECT_PAGES = [
  { key: 'analysis', title: 'Analysis', dotKicker: '#2F6B3E',
    T: { en: { back: 'Notes', kicker: 'Notes', title: 'Analysis', lede: 'Two lectures, two semesters: functions of one variable in Analysis 1, several variables in Analysis 2.', navLabel: 'Lectures', allNotes: 'All notes', a: 'Analysis 1', aSem: 'Semester 1', aSub: 'One variable', b: 'Analysis 2', bSem: 'Semester 2', bSub: 'Several variables', vizLink: 'Analysis comes with interactive visualizations.', toViz: 'To the visualizations' },
         de: { back: 'Notizen', kicker: 'Notizen', title: 'Analysis', lede: 'Zwei Vorlesungen, zwei Semester: Funktionen einer Variablen in Analysis 1, mehrerer Variablen in Analysis 2.', navLabel: 'Vorlesungen', allNotes: 'Alle Notizen', a: 'Analysis 1', aSem: 'Semester 1', aSub: 'Eine Variable', b: 'Analysis 2', bSem: 'Semester 2', bSub: 'Mehrere Variablen', vizLink: 'Zu Analysis gibt es interaktive Visualisierungen.', toViz: 'Zu den Visualisierungen' } },
    tileA: { href: `${BASE}/analysis-1/`, bg: '#2F6B3E', fg: '#FFFFFF', sub: '#E3F0E5', svg: `<svg width="108" height="108" viewBox="0 0 130 130" aria-hidden="true" style="flex: 0 0 auto; align-self: center">
<path class="ani a-grow" d="M22 104 L22 70 C45 30 70 30 90 52 C100 63 106 60 110 56 L110 104 Z" fill="#FFFFFF" fill-opacity="0.3"></path>
<path d="M22 70 C45 30 70 30 90 52 C100 63 106 60 110 56" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"></path>
<path d="M16 104 H116 M22 110 V18" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"></path>
</svg>` },
    tileB: { href: `${BASE}/analysis-2/`, bg: '#86B892', fg: '#12301A', sub: '#1F4529', svg: `<svg width="108" height="108" viewBox="0 0 130 130" aria-hidden="true" style="flex: 0 0 auto; align-self: center">
<g class="ani a-spin" fill="none" stroke="#12301A" stroke-width="2.2">
<ellipse cx="65" cy="65" rx="48" ry="30"></ellipse><ellipse cx="65" cy="65" rx="32" ry="19"></ellipse><ellipse cx="65" cy="65" rx="15" ry="9"></ellipse>
</g>
<circle cx="65" cy="65" r="4" fill="#12301A"></circle>
</svg>` },
    link: { href: '/analysis-visualizations/', text: 'vizLink', to: 'toViz' } },
  { key: 'experimentalphysik', title: 'Experimental physics', dotKicker: '#C27A3A',
    T: { en: { back: 'Notes', kicker: 'Notes', title: 'Experimental physics', lede: 'Two lectures, two semesters: mechanics in Experimental Physics 1, electromagnetism in Experimental Physics 2.', navLabel: 'Lectures', allNotes: 'All notes', a: 'Experimental Physics 1', aSem: 'Semester 1', aSub: 'Mechanics', b: 'Experimental Physics 2', bSem: 'Semester 2', bSub: 'Electricity and magnetism', vizLink: 'Both lectures come with interactive visualizations.', toViz: 'Go to projects' },
         de: { back: 'Notizen', kicker: 'Notizen', title: 'Experimentalphysik', lede: 'Zwei Vorlesungen, zwei Semester: Mechanik in Experimentalphysik 1, Elektromagnetismus in Experimentalphysik 2.', navLabel: 'Vorlesungen', allNotes: 'Alle Notizen', a: 'Experimentalphysik 1', aSem: 'Semester 1', aSub: 'Mechanik', b: 'Experimentalphysik 2', bSem: 'Semester 2', bSub: 'Elektrizität und Magnetismus', vizLink: 'Zu beiden Vorlesungen gibt es interaktive Visualisierungen.', toViz: 'Zu den Projekten' } },
    tileA: { href: `${BASE}/experimentalphysik-1/`, bg: '#C27A3A', fg: '#2A1606', sub: '#3A1D0B', svg: `<svg width="108" height="108" viewBox="0 0 130 130" aria-hidden="true" style="flex: 0 0 auto; align-self: center">
<path d="M22 108 A92 92 0 0 0 108 108" fill="none" stroke="#2A1606" stroke-opacity="0.35" stroke-width="2.5" stroke-dasharray="0 8" stroke-linecap="round"></path>
<line x1="40" y1="14" x2="90" y2="14" stroke="#2A1606" stroke-width="3" stroke-linecap="round"></line>
<g class="ani a-swing"><line x1="65" y1="14" x2="65" y2="104" stroke="#2A1606" stroke-width="2"></line><circle cx="65" cy="104" r="12" fill="#2A1606"></circle></g>
</svg>` },
    tileB: { href: `${BASE}/experimentalphysik-2/`, bg: '#E0A65E', fg: '#2A1606', sub: '#3A1D0B', svg: `<svg width="108" height="108" viewBox="0 0 130 130" aria-hidden="true" style="flex: 0 0 auto; align-self: center">
<g fill="none" stroke="#2A1606" stroke-width="2" stroke-dasharray="6 4" stroke-linecap="round">
<path class="ani a-flow" d="M35 65 H95"></path><path class="ani a-flow" d="M35 65 C48 45 82 45 95 65"></path><path class="ani a-flow" d="M35 65 C48 85 82 85 95 65"></path><path class="ani a-flow" d="M35 65 C40 20 90 20 95 65"></path><path class="ani a-flow" d="M35 65 C40 110 90 110 95 65"></path>
</g>
<circle cx="35" cy="65" r="10" fill="#2A1606"></circle><circle cx="95" cy="65" r="10" fill="#E0A65E" stroke="#2A1606" stroke-width="2.5"></circle>
</svg>` },
    link: { href: '/projects.html', text: 'vizLink', to: 'toViz' } },
  { key: 'theoretische-physik', title: 'Theoretical physics', dotKicker: '#4A6FA5',
    T: { en: { back: 'Notes', kicker: 'Notes', title: 'Theoretical physics', lede: 'Mechanics in Theoretical Physics 1. Theoretical Physics 2 is running this semester, and its notes grow along with it.', navLabel: 'Lectures', allNotes: 'All notes', a: 'Theoretical Physics 1', aSem: 'Semester 2', aSub: 'Mechanics', b: 'Theoretical Physics 2', bSem: 'Semester 3', bSub: 'In progress', vizLink: 'Theoretical Physics 1 comes with the mechanics visualizations.', toViz: 'Go to projects' },
         de: { back: 'Notizen', kicker: 'Notizen', title: 'Theoretische Physik', lede: 'Mechanik in Theoretischer Physik 1. Theoretische Physik 2 läuft dieses Semester, die Notizen wachsen mit.', navLabel: 'Vorlesungen', allNotes: 'Alle Notizen', a: 'Theoretische Physik 1', aSem: 'Semester 2', aSub: 'Mechanik', b: 'Theoretische Physik 2', bSem: 'Semester 3', bSub: 'Läuft gerade', vizLink: 'Zu Theoretischer Physik 1 passen die Mechanik-Visualisierungen.', toViz: 'Zu den Projekten' } },
    tileA: { href: `${BASE}/theoretische-physik-1/`, bg: '#4A6FA5', fg: '#FFFFFF', sub: '#FFFFFF', svg: `<svg width="108" height="108" viewBox="0 0 130 130" aria-hidden="true" style="flex: 0 0 auto; align-self: center">
<circle cx="65" cy="65" r="44" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2.5" stroke-dasharray="0 8" stroke-linecap="round"></circle>
<circle cx="65" cy="65" r="12" fill="#FFFFFF"></circle>
<g class="ani a-spin"><circle cx="109" cy="65" r="7" fill="#FFFFFF"></circle></g>
</svg>` },
    tileB: { href: `${BASE}/theoretische-physik-2/`, bg: '#A3BDE3', fg: '#13233F', sub: '#23385E', svg: `<svg width="108" height="108" viewBox="0 0 130 130" aria-hidden="true" style="flex: 0 0 auto; align-self: center">
<defs><clipPath id="wv"><rect x="15" y="20" width="100" height="90" rx="12"></rect></clipPath></defs>
<g clip-path="url(#wv)"><path class="ani a-scroll" d="M15 65 q12 -26 24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#13233F" stroke-width="3" stroke-linecap="round"></path>
<path class="ani a-scroll" d="M15 65 q12 14 24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#13233F" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round" style="animation-duration: 1.8s"></path></g>
</svg>` },
    link: { href: '/projects.html', text: 'vizLink', to: 'toViz' } }
];

function tile(tl, which, delay) {
  return `<a class="tile fade" href="${tl.href}" style="display: flex; justify-content: space-between; gap: 20px; min-height: clamp(190px, calc(100vh - 560px), 300px); box-sizing: border-box; padding: 28px; border-radius: 32px; background: ${tl.bg}; color: ${tl.fg}; animation-delay: ${delay}s">
<span style="display: flex; flex-direction: column; justify-content: space-between; gap: 24px; min-width: 0">
<span style="font-size: 13px; font-weight: 600">{{t.${which}Sem}}</span>
<span><span style="display: block; font-family: Newsreader, Georgia, serif; font-size: 34px; line-height: 1.05">{{t.${which}}}</span><span style="display: block; margin-top: 10px; font-size: 15px; color: ${tl.sub}">{{t.${which}Sub}}</span><span style="display: block; margin-top: 20px; font-size: 15px; font-weight: 500">{{t.allNotes}} <span class="arrow" aria-hidden="true">→</span></span></span>
</span>
${tl.svg}
</a>`;
}

function buildSubjects() {
  for (const p of SUBJECT_PAGES) {
    const template = `${HEADER(`${BASE}/`, '{{t.back}}')}

<section class="fade" style="padding: 8px 0 20px; max-width: 860px">
<p style="display: flex; align-items: center; gap: 10px; margin: 0 0 16px; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; color: #2F6B3E; font-weight: 600"><span aria-hidden="true" style="width: 12px; height: 12px; border-radius: 999px; background: ${p.dotKicker}"></span>{{t.kicker}}</p>
<h1 class="big" style="margin: 0; font-family: Newsreader, Georgia, serif; font-weight: 400; font-size: 52px; line-height: 1.04; letter-spacing: -0.02em">{{t.title}}</h1>
<p style="margin: 12px 0 0; font-size: 17px; color: #2C2A26">{{t.lede}}</p>
</section>

<nav class="tiles" aria-label="{{t.navLabel}}" style="padding-bottom: 20px">
${tile(p.tileA, 'a', 0.15)}
${tile(p.tileB, 'b', 0.27)}
</nav>

<a class="lnk fade" href="${p.link.href}" style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px 20px; margin-bottom: 16px; padding: 16px 24px; border-radius: 24px; background: rgba(255,255,255,.75); animation-delay: .39s">
<span style="font-size: 16px">{{t.${p.link.text}}}</span>
<span style="font-size: 15px; font-weight: 500">{{t.${p.link.to}}} <span class="arrow" aria-hidden="true">→</span></span>
</a>

${GUARANTEE}

${FOOTER}`;
    const logic = `const TT = ${json({ en: { ...COMMON_T.en, ...p.T.en }, de: { ...COMMON_T.de, ...p.T.de } })};
class Component extends DCLogic {
  renderVals() {
    const de = (this.state.lang || 'en') === 'de';
    return { t: de ? TT.de : TT.en,
      ${LANG_VALS} };
  }
}`;
    write(path.join(OUT, p.key, 'index.html'), dcPage({ title: `Notes: ${p.title} · Lukas Schreyögg`, desc: `Student notes: ${p.title}.`, template, logic }));
  }
}

// ---------------------------------------------------------------- Vorlesungsseiten (Liste mit Suche)
function buildCourses() {
  for (const c of COURSES) {
    const data = {
      extra: c.extra.map((n) => ({ title: n.main, titleEn: n.enMain, url: n.url, kind: n.kind, q: (n.main + ' ' + n.enMain + ' ' + n.aliases.join(' ')).toLowerCase() })),
      chapters: c.chapters.map((ch) => ({ id: ch.id, num: ch.num, name: ch.name, nameEn: ch.en,
        notes: ch.notes.map((n) => ({ title: n.main, titleEn: n.enMain, url: n.url, q: (n.main + ' ' + n.enMain + ' ' + n.en + ' ' + n.aliases.join(' ') + ' ' + ch.name + ' ' + ch.en).toLowerCase() })) }))
    };
    const viz = c.viz ? `<a class="lnk fade" href="${c.viz.href}" data-lock="${c.viz.lock}" data-lock-hide style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px 20px; margin-bottom: 16px; padding: 16px 24px; border-radius: 24px; background: rgba(255,255,255,.75); animation-delay: .39s">
<span style="font-size: 16px">{{t.vizLink}}</span>
<span style="font-size: 15px; font-weight: 500">{{t.toViz}} <span class="arrow" aria-hidden="true">→</span></span>
</a>` : '';
    const template = `${HEADER(c.back, '{{t.back}}')}

<section class="fade" style="padding: 8px 0 20px; max-width: 860px">
<p style="display: flex; align-items: center; gap: 10px; margin: 0 0 16px; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; color: #2F6B3E; font-weight: 600"><span aria-hidden="true" style="width: 12px; height: 12px; border-radius: 999px; background: ${c.dot}"></span>{{t.kicker}}</p>
<h1 class="big" style="margin: 0; font-family: Newsreader, Georgia, serif; font-weight: 400; font-size: 52px; line-height: 1.04; letter-spacing: -0.02em">{{t.title}}</h1>
<p style="margin: 12px 0 0; font-size: 17px; color: #2C2A26">{{t.lede}}</p>
</section>

<section class="fade" style="margin-bottom: 16px; animation-delay: .1s">
<sc-if value="{{hasTopics}}">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-bottom: 16px">
<label style="position: relative; display: flex; align-items: center; gap: 12px; height: 52px; padding: 0 20px; border-radius: 999px; background: #FFFFFF; border: 1.5px solid rgba(29,29,27,.15); flex: 1 1 320px; max-width: 460px; box-sizing: border-box">
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#45423C" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>
<span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">{{t.search}}</span>
<input type="search" value="{{q}}" onChange="{{onQ}}" placeholder="{{t.search}}" style="flex: 1 1 auto; min-width: 0; height: 40px; border: 0; outline: none; background: transparent; font-family: Inter, system-ui, sans-serif; font-size: 16px; color: #1D1D1B">
</label>
<sc-for list="{{overview}}" as="x">
<a class="row" href="{{x.url}}" style="--tint: #FFFFFF; display: inline-flex; align-items: center; gap: 10px; height: 52px; padding: 0 22px; border-radius: 999px; background: rgba(255,255,255,.6); border: 1.5px solid rgba(29,29,27,.12); box-sizing: border-box; font-size: 15px; font-weight: 500">
<span aria-hidden="true" style="width: 10px; height: 10px; border-radius: 999px; background: ${c.dot}"></span>{{t.overview}} <span class="arrow" aria-hidden="true">→</span>
</a>
</sc-for>
</div>
<sc-if value="{{hasConn}}">
<div style="background: rgba(255,255,255,.6); border-radius: 28px; padding: 10px; margin-bottom: 14px">
<div style="display: flex; align-items: baseline; gap: 14px; padding: 12px 14px 8px">
<h2 style="flex: 1 1 auto; margin: 0; font-family: Newsreader, Georgia, serif; font-weight: 400; font-size: 26px; line-height: 1.15">{{t.connections}}</h2>
<span style="flex: 0 0 auto; font-size: 13px; color: #45423C">{{t.connHint}}</span>
</div>
<div class="rows2">
<sc-for list="{{conn}}" as="r">
<a class="row" href="{{r.url}}" style="--tint: #FFFFFF; display: flex; align-items: center; gap: 18px; padding: 12px 14px; border-radius: 18px">
<span aria-hidden="true" style="flex: 0 0 auto; width: 30px; display: flex"><span style="width: 10px; height: 10px; border-radius: 999px; border: 2px solid ${c.dot}"></span></span>
<span style="flex: 1 1 auto; min-width: 0; font-size: 17px">{{r.title}}</span>
<span class="arrow" aria-hidden="true" style="color: ${c.dot}">→</span>
</a>
</sc-for>
</div>
</div>
</sc-if>
<sc-for list="{{chapters}}" as="ch">
<div id="{{ch.id}}" style="background: #FFFFFF; border-radius: 28px; padding: 10px; margin-bottom: 14px; scroll-margin-top: 16px">
<div style="display: flex; align-items: baseline; gap: 14px; padding: 12px 14px 8px">
<span style="flex: 0 0 auto; width: 30px; font-size: 13px; font-weight: 600; color: #2F6B3E; font-variant-numeric: tabular-nums">{{ch.num}}</span>
<h2 style="flex: 1 1 auto; margin: 0; font-family: Newsreader, Georgia, serif; font-weight: 400; font-size: 26px; line-height: 1.15">{{ch.name}}</h2>
<span style="flex: 0 0 auto; font-size: 13px; color: #45423C">{{ch.count}}</span>
</div>
<div class="rows2">
<sc-for list="{{ch.rows}}" as="r">
<a class="row" href="{{r.url}}" style="--tint: ${c.tint}; display: flex; align-items: center; gap: 18px; padding: 12px 14px; border-radius: 18px">
<span style="flex: 0 0 auto; width: 30px; font-size: 13px; font-weight: 600; color: #2F6B3E; font-variant-numeric: tabular-nums">{{r.num}}</span>
<span style="flex: 1 1 auto; min-width: 0; font-size: 17px">{{r.title}}</span>
<span class="arrow" aria-hidden="true" style="color: ${c.dot}">→</span>
</a>
</sc-for>
</div>
</div>
</sc-for>
<sc-if value="{{noMatch}}"><div style="background: #FFFFFF; border-radius: 28px; padding: 18px 24px; font-size: 15px; color: #45423C">{{t.noMatch}}</div></sc-if>
</sc-if>
<sc-if value="{{isEmpty}}">
<div style="background: #FFFFFF; border-radius: 28px; padding: 32px; font-size: 17px; color: #2C2A26">{{t.empty}}</div>
</sc-if>
</section>

${viz}

${GUARANTEE}

${FOOTER}`;
    const T = {
      en: { ...COMMON_T.en, search: 'Search notes', noMatch: 'No note matches your search.', back: c.backEn, kicker: c.subj === 'la' ? 'Notes · Linear algebra' : `Notes · ${SUBJECTS[c.subj].en}`, title: c.en, lede: c.ledeEn, empty: c.emptyEn || '', notes: 'notes', note: 'note', vizLink: c.viz ? c.viz.en : '', toViz: c.viz ? c.viz.toEn : '', overview: 'Overview', connections: 'How it fits together', connHint: 'Connection pages' },
      de: { ...COMMON_T.de, search: 'Notizen durchsuchen', noMatch: 'Keine Notiz passt zur Suche.', back: c.backDe, kicker: c.subj === 'la' ? 'Notizen · Lineare Algebra' : `Notizen · ${SUBJECTS[c.subj].de}`, title: c.de, lede: c.ledeDe, empty: c.emptyDe || '', notes: 'Notizen', note: 'Notiz', vizLink: c.viz ? c.viz.de : '', toViz: c.viz ? c.viz.toDe : '', overview: 'Überblick', connections: 'Wie alles zusammenhängt', connHint: 'Zusammenhangsseiten' }
    };
    const logic = `const D = ${json(data)};
const TT = ${json(T)};
class Component extends DCLogic {
  componentDidMount() {
    if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(() => el.scrollIntoView(), 60); }
  }
  renderVals() {
    const de = (this.state.lang || 'en') === 'de';
    const t = de ? TT.de : TT.en;
    const q = this.state.q || '';
    const words = q.trim().toLowerCase().split(/\\s+/).filter(Boolean);
    const hit = (s) => words.every((w) => s.indexOf(w) >= 0);
    const total = D.chapters.reduce((a, ch) => a + ch.notes.length, 0);
    const chapters = D.chapters.map((ch) => {
      const rows = ch.notes.map((n, i) => ({ title: de ? n.title : n.titleEn, url: n.url, num: String(i + 1).padStart(2, '0'), ok: hit(n.q) })).filter((r) => r.ok);
      return { id: ch.id, num: ch.num, name: de ? ch.name : ch.nameEn, rows, count: rows.length + ' ' + (rows.length === 1 ? t.note : t.notes) };
    }).filter((ch) => ch.rows.length > 0);
    const overview = D.extra.filter((x) => x.kind === 'overview');
    const conn = D.extra.filter((x) => x.kind === 'connection' && (!words.length || hit(x.q))).map((x) => ({ title: de ? x.title : x.titleEn, url: x.url }));
    return {
      t, q, chapters, overview, conn, hasConn: conn.length > 0,
      hasTopics: total > 0, isEmpty: total === 0, noMatch: total > 0 && chapters.length === 0 && conn.length === 0,
      onQ: (e) => this.setState({ q: e.target.value }),
      ${LANG_VALS} };
  }
}`;
    write(path.join(OUT, c.key, 'index.html'), dcPage({ title: `Notes: ${c.en} · Lukas Schreyögg`, desc: `Student notes: ${c.en}.`, template, logic }));
  }
}

// ---------------------------------------------------------------- Notizseiten
const LANG_EARLY = `<script>(function(){var l='en';try{var q=(location.search.match(/[?&]lang=(en|de)\\b/)||[])[1];var s=localStorage.getItem('lang');l=q||(s==='de'||s==='en'?s:'en')}catch(e){}document.documentElement.lang=l})();</script>`;
const NOTE_CSS = `html[lang="de"] .lang-en{display:none!important}html:not([lang="de"]) .lang-de{display:none!important}
.wrap{max-width:1120px;min-height:100vh;box-sizing:border-box;margin:0 auto;padding:0 28px;display:flex;flex-direction:column}
.layout{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:20px;align-items:start;margin-bottom:16px}
@media (max-width:980px){.layout{grid-template-columns:minmax(0,1fr)}.aside{position:static!important}}
.prose{background:#FFFFFF;border-radius:32px;padding:30px 40px 34px;font-size:17px;line-height:1.7;color:#1D1D1B;min-width:0}
@media (max-width:640px){.prose{padding:22px 20px 26px;border-radius:26px;font-size:16.5px}.wrap{padding:0 16px}}
.prose>:first-child{margin-top:0}
.prose p{margin:.75em 0}
.prose h2{font-family:Newsreader,Georgia,serif;font-weight:400;font-size:30px;line-height:1.15;margin:1.6em 0 .45em;display:flex;align-items:center;gap:12px;scroll-margin-top:16px}
.prose h2::before{content:"";flex:0 0 auto;width:10px;height:10px;border-radius:999px;background:var(--c)}
.prose h3{font-size:18px;font-weight:600;margin:1.4em 0 .3em;scroll-margin-top:16px}
.prose strong{font-weight:600}
.prose ul,.prose ol{padding-left:1.35em;margin:.6em 0}
.prose li{margin:.25em 0}
.prose li::marker{color:var(--c)}
.prose a.wl{text-decoration:underline;text-decoration-color:var(--c);text-decoration-thickness:2px;text-underline-offset:3px;border-radius:6px;transition:background-color .3s}
.prose a.wl:hover{background:var(--tint)}
.prose figure{margin:1.3em 0}
.prose figure img{display:block;max-width:100%;height:auto;margin:0 auto;border-radius:18px}
.prose .katex{font-size:1.08em}
.prose .katex-display{overflow-x:auto;overflow-y:hidden;padding:.35em 0;margin:.8em 0}
.prose .tbl{overflow-x:auto;margin:1em 0;border:1px solid rgba(29,29,27,.1);border-radius:18px}
.prose table{border-collapse:collapse;width:100%;font-size:15.5px;line-height:1.55}
.prose th{text-align:left;font-weight:600;background:var(--tint)}
.prose th,.prose td{padding:10px 14px;border-bottom:1px solid rgba(29,29,27,.08);vertical-align:top}
.prose tr:last-child td{border-bottom:0}
.prose blockquote{margin:1em 0;padding:10px 18px;border-left:4px solid var(--c);background:var(--tint);border-radius:0 14px 14px 0}
.prose hr{border:0;border-top:1px solid rgba(29,29,27,.12);margin:1.6em 0}
.prose code{font-size:.92em;background:#F2F2EE;padding:.1em .35em;border-radius:6px}
.side{background:rgba(255,255,255,.75);border-radius:24px;padding:18px 18px 14px;margin-bottom:14px}
.side h3{margin:0 0 8px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#2F6B3E;font-weight:600}
.side a{display:block;padding:6px 10px;margin:0 -10px;border-radius:12px;font-size:14.5px;line-height:1.35;transition:background-color .3s}
.side a:hover{background:var(--tint)}
.side a.cur{font-weight:600;background:var(--tint)}
.pnav{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px}
@media (max-width:640px){.pnav{grid-template-columns:1fr}}
.pn{display:flex;flex-direction:column;gap:4px;padding:16px 22px;border-radius:24px;background:rgba(255,255,255,.75);transition:transform .45s cubic-bezier(.2,.8,.2,1),background-color .45s}
.pn:hover{transform:translateY(-3px);background:#FFFFFF}
.pn small{font-size:13px;color:#45423C}.pn span{font-size:17px}
.pn.next{text-align:right}`;

const NOTE_JS = `(function(){
  var S=window.SITE||{};
  function lang(){var q=(location.search.match(/[?&]lang=(en|de)\\b/)||[])[1];if(q)return q;try{var s=localStorage.getItem('lang');if(s==='en'||s==='de')return s}catch(e){}return 'en'}
  function apply(l){
    document.documentElement.lang=l;
    var els=document.querySelectorAll('[data-en]');
    for(var i=0;i<els.length;i++){els[i].textContent=els[i].getAttribute('data-'+l)}
    var b=document.getElementById('lang');
    if(b){b.querySelector('.knob').style.left=l==='de'?'49px':'3px';b.querySelector('.en').style.color=l==='de'?'#1D1D1B':'#FFFFFF';b.querySelector('.de').style.color=l==='de'?'#FFFFFF':'#1D1D1B';b.setAttribute('aria-label',l==='de'?'Sprache auf Englisch umstellen':'Switch language to German')}
    var cv=document.getElementById('cv');
    if(cv&&S.cv){var c=S.cv[l]||S.cv.en;cv.href='/'+String(c).replace(/^\\/+/,'')}
  }
  var cur=lang();apply(cur);
  var b=document.getElementById('lang');
  if(b)b.addEventListener('click',function(){cur=cur==='de'?'en':'de';try{localStorage.setItem('lang',cur)}catch(e){}apply(cur)});
})();`;

function L(de, en) { return `<span data-de="${esc(de)}" data-en="${esc(en)}">${esc(en)}</span>`; }

function buildNotes() {
  write(path.join(OUT, 'assets', 'note.js'), NOTE_JS);
  for (const c of COURSES) {
    const seq = [...c.extra, ...c.chapters.flatMap((ch) => ch.notes)];
    for (const n of c.notes) {
      const ch = n.chapter;
      const i = seq.indexOf(n);
      const prev = seq[i - 1], next = seq[i + 1];
      const kickerDe = `Notizen · ${c.de}${ch ? ' · ' + ch.num + ' ' + ch.name : ''}`;
      const kickerEn = `Notes · ${c.en}${ch ? ' · ' + ch.num + ' ' + ch.en : ''}`;
      const T = (x) => L(x.main, x.enMain);
      const sib = ch ? ch.notes : c.extra;
      const back = [...n.backlinks].sort((a, b) => collator.compare(a.main, b.main));
      const aside = `<aside class="aside" style="position: sticky; top: 16px">
${n.toc.length > 1 ? `<div class="side lang-de"><h3>Auf dieser Seite</h3>
${n.toc.map((x) => `<a href="#${x.id}">${esc(x.text)}</a>`).join('\n')}
</div>` : ''}
${n.hasEn && n.enToc.length > 1 ? `<div class="side lang-en"><h3>On this page</h3>
${n.enToc.map((x) => `<a href="#${x.id}">${esc(x.text)}</a>`).join('\n')}
</div>` : ''}
<div class="side"><h3>${ch ? L(ch.num + ' · ' + ch.name, ch.num + ' · ' + ch.en) : L('Überblick', 'Overview')}</h3>
${sib.map((s) => `<a href="${s.url}"${s === n ? ' class="cur" aria-current="page"' : ''}>${T(s)}</a>`).join('\n')}
<a href="${BASE}/${c.key}/" style="margin-top: 6px; color: #2F6B3E; font-weight: 500">${L('Alle Notizen', 'All notes')} <span class="arrow" aria-hidden="true">→</span></a>
</div>
${back.length ? `<div class="side"><h3>${L('Verlinkt von', 'Linked from')}</h3>
${back.slice(0, 12).map((s) => `<a href="${s.url}">${T(s)}</a>`).join('\n')}
</div>` : ''}
</aside>`;
      const pn = `<nav class="pnav" aria-label="${esc('Weitere Notizen')}">
${prev ? `<a class="pn" href="${prev.url}"><small>← ${L('Vorherige Notiz', 'Previous note')}</small><span>${T(prev)}</span></a>` : '<span></span>'}
${next ? `<a class="pn next" href="${next.url}"><small>${L('Nächste Notiz', 'Next note')} →</small><span>${T(next)}</span></a>` : '<span></span>'}
</nav>`;
      const html = `${head({ title: `${n.hasEn && n.enMain !== n.main ? n.enMain + ' · ' + n.main : n.main} · Physik Notes`, desc: `${n.main}: Notiz zu ${c.de}.`, css: NOTE_CSS, extra: `<link rel="stylesheet" href="${BASE}/assets/katex/katex.min.css">\n${LANG_EARLY}` })}
<body>
<div style="min-height: 100vh; background: #EEF4EE; color: #1D1D1B; font-family: Inter, system-ui, sans-serif; line-height: 1.6; --c: ${c.dot}; --tint: ${c.tint}">
<div class="wrap">
<header style="display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 20px 0">
<a href="${BASE}/${c.key}/${ch ? '#' + ch.id : ''}" style="font-family: Newsreader, Georgia, serif; font-size: 20px">← ${L(c.de, c.en)}</a>
<div style="display: flex; align-items: center; gap: 12px">
<button id="lang" type="button" aria-label="Switch language to German" style="position: relative; width: 96px; height: 44px; border-radius: 999px; border: 1px solid rgba(29,29,27,.2); background: rgba(255,255,255,.6); cursor: pointer; padding: 0; font-family: Inter, system-ui, sans-serif">
<span class="knob" aria-hidden="true" style="position: absolute; top: 3px; left: 3px; width: 44px; height: 36px; border-radius: 999px; background: #1D1D1B"></span>
<span class="en" style="position: absolute; left: 0; top: 0; width: 48px; height: 42px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 600; color: #FFFFFF; transition: color .45s">EN</span>
<span class="de" style="position: absolute; right: 0; top: 0; width: 48px; height: 42px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 600; color: #1D1D1B; transition: color .45s">DE</span>
</button>
<a id="cv" href="/cv.pdf" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; height: 44px; box-sizing: border-box; padding: 0 22px; border-radius: 999px; background: #1D1D1B; color: #FFFFFF; font-size: 14px; font-weight: 500">${L('Lebenslauf', 'CV')}</a>
</div>
</header>

<section class="fade" style="padding: 8px 0 22px; max-width: 860px">
<p style="display: flex; align-items: center; gap: 10px; margin: 0 0 16px; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; color: #2F6B3E; font-weight: 600"><span aria-hidden="true" style="flex: 0 0 auto; width: 12px; height: 12px; border-radius: 999px; background: ${c.dot}"></span>${L(kickerDe, kickerEn)}</p>
<h1 class="big lang-de" style="margin: 0; font-family: Newsreader, Georgia, serif; font-weight: 400; font-size: 52px; line-height: 1.04; letter-spacing: -0.02em">${rich(n.mainRaw)}</h1>
<h1 class="big lang-en" style="margin: 0; font-family: Newsreader, Georgia, serif; font-weight: 400; font-size: 52px; line-height: 1.04; letter-spacing: -0.02em">${rich(n.enRaw)}</h1>
${n.en ? `<p class="lang-de" style="margin: 10px 0 0; font-family: Newsreader, Georgia, serif; font-style: italic; font-size: 22px; color: #45423C">${esc(n.en)}</p>` : ''}
${n.hasEn && n.enMain !== n.main ? `<p class="lang-en" style="margin: 10px 0 0; font-family: Newsreader, Georgia, serif; font-style: italic; font-size: 22px; color: #45423C">German: ${esc(n.main)}</p>` : ''}
</section>

<div class="layout fade" style="animation-delay: .1s">
<article class="prose">
${n.hasEn ? `<div class="lang-de">
${n.html}
</div>
<div class="lang-en">
${n.enHtml}
</div>` : `<p class="lang-en" style="padding: 10px 16px; border-radius: 14px; background: var(--tint); font-size: 15px">This note is only available in German so far.</p>
${n.html}`}
</article>
${aside}
</div>

${pn}

<p style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; margin: 0 0 16px; padding: 12px 18px; border-radius: 16px; background: rgba(63,122,78,.1); font-size: 13px; color: #2C2A26"><span><b style="font-weight: 600">${L(COMMON_T.de.noGuarantee, COMMON_T.en.noGuarantee)}</b> ${L(COMMON_T.de.feedback, COMMON_T.en.feedback)}</span><a href="mailto:lukas.schreyoegg@tum.de?subject=${encodeURIComponent('Notes: ' + n.main)}" style="font-weight: 600; color: #2F6B3E; text-decoration: underline">${L(COMMON_T.de.mailBtn, COMMON_T.en.mailBtn)}</a></p>

${FOOTER}
</div>
</div>
<script src="/config.js"></script>
<script src="${BASE}/assets/note.js"></script>
</body>
</html>
`;
      write(path.join(OUT, c.key, n.slug, 'index.html'), html);
    }
  }
}

// ---------------------------------------------------------------- Dateien kopieren
function copyAssets() {
  const img = path.join(SRC, IMG_DIR);
  for (const dir of [path.join(EN_ROOT, IMG_DIR), img]) if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) fs.cpSync(path.join(dir, f), path.join(OUT, 'bilder', nfc(f)));
  const kd = path.join('node_modules', 'katex', 'dist');
  fs.mkdirSync(path.join(OUT, 'assets', 'katex'), { recursive: true });
  fs.cpSync(path.join(kd, 'katex.min.css'), path.join(OUT, 'assets', 'katex', 'katex.min.css'));
  fs.cpSync(path.join(kd, 'fonts'), path.join(OUT, 'assets', 'katex', 'fonts'), { recursive: true });
  write(path.join(OUT, '.nojekyll'), '');
}

// ---------------------------------------------------------------- los
fs.rmSync(OUT, { recursive: true, force: true });
copyAssets();
buildIndex();
buildSubjects();
buildCourses();
buildNotes();

// doppelte URLs prüfen
const seen = new Map();
for (const n of notes) { if (seen.has(n.url)) console.warn('Doppelte URL:', n.url, n.name, seen.get(n.url)); seen.set(n.url, n.name); }
if (unresolved.length) { console.warn(`${unresolved.length} Links ohne Ziel (als Text gelassen):`); for (const u of unresolved.slice(0, 40)) console.warn('  ' + u); }
if (missingEn.length) console.warn(`${missingEn.length} Notizen ohne englische Fassung (zeigen auf Englisch die deutsche):`, missingEn.slice(0, 10).join(', '));
console.log(`Fertig: ${notes.length} Notizen (${notes.length - missingEn.length} auch auf Englisch), ${COURSES.length} Vorlesungen → ${OUT}/`);
