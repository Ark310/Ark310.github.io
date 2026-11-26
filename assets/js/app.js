// Site behaviour. Classic script (works from file://); pure helpers are exported on
// globalThis.Showcase for the Node tests, and init() only runs when a DOM exists.
(function () {
const NS = (globalThis.Showcase = globalThis.Showcase || {});
const GH = 'https://github.com/Ark310/';
const CERT_THUMBS = 'assets/certs/';
const CERT_PAGE = 'https://github.com/Ark310/portfolio/blob/main/certifications/';
const CATEGORY_LABELS = {
  ai: 'AI & Dev Tools', automation: 'Automation', reporting: 'Reporting', docs: 'Docs & Specs',
  systems: 'Systems', security: 'Security', experimental: 'Experimental', web: 'Web',
};

// ---------- pure helpers (unit-tested) ----------

function filterProjects(projects, { category, query }) {
  const q = (query || '').trim().toLowerCase();
  return projects.filter(p => {
    if (category && category !== 'all' && p.category !== category) return false;
    if (!q) return true;
    return [p.title, p.tagline, p.repo, ...(p.stack || [])].join(' ').toLowerCase().includes(q);
  });
}

function shouldToggleTerminal(e, ctx = {}) {
  if (!['~', '`'].includes(e.key)) return false;
  if (ctx.dialogOpen) return false; // a modal owns the keyboard; the terminal would open behind it
  const t = e.target || {};
  if (t.isContentEditable) return false;
  return !['INPUT', 'TEXTAREA', 'SELECT'].includes((t.tagName || '').toUpperCase());
}

function skillUsage(skills, projects, experience, skillName) {
  const skill = skills.groups.flatMap(g => g.skills).find(s => s.name === skillName);
  if (!skill) return { roles: [], projects: [] };
  const roles = experience.roles.filter(r => skill.where.includes(r.id)).map(r => `${r.title} · ${r.company}`);
  const cats = skill.where.filter(w => w.startsWith('projects:')).map(w => w.slice(9));
  return { roles, projects: projects.filter(p => cats.includes(p.category)).map(p => p.repo) };
}

// "a **b** c" -> [{text:'a ',bold:false},{text:'b',bold:true},{text:' c',bold:false}]
function inlineParts(text) {
  return text.split(/\*\*(.+?)\*\*/).map((t, i) => ({ text: t, bold: i % 2 === 1 })).filter(p => p.text);
}

// 3496 -> '3,400' (round down to the hundred so the '+' stays true)
function roundDown(n) {
  return (Math.floor(n / 100) * 100).toLocaleString('en');
}

// Children may be nested arrays (e.g. [heading, list] per theme); flatten fully and drop null/false.
function kids(children) {
  return children.flat(Infinity).filter(c => c != null && c !== false);
}

function monthLabel(ym) {
  if (!ym || ym === 'Present') return 'Present';
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleString('en', { month: 'short', year: 'numeric' });
}

// The profile's featured projects, in order (the profile, hub and this timeline share one list).
function showcaseProjects(d) {
  const by = new Map(d.projects.map(p => [p.repo, p]));
  return ((d.profile || {}).profileFeatured || []).map(r => by.get(r)).filter(Boolean);
}

Object.assign(NS, { showcaseProjects, filterProjects, shouldToggleTerminal, skillUsage, inlineParts, monthLabel, roundDown, kids, CATEGORY_LABELS });

// ---------- DOM ----------

function h(tag, props, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids(children)) el.append(c.nodeType ? c : document.createTextNode(String(c)));
  return el;
}

function rich(text) {
  return inlineParts(text).map(p => (p.bold ? h('strong', { text: p.text }) : document.createTextNode(p.text)));
}

function renderHero(d) {
  const lines = ['IT Support & Systems', 'Automation Builder', 'Building with AI', 'Apple Certified Support Technician'];
  const typed = document.getElementById('typed');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { typed.textContent = lines[0]; }
  else {
    let li = 0, ci = 0, del = false;
    const tick = () => {
      const w = lines[li];
      ci += del ? -1 : 1;
      typed.textContent = w.slice(0, ci);
      let wait = del ? 35 : 70;
      if (!del && ci === w.length) { del = true; wait = 1600; }
      else if (del && ci === 0) { del = false; li = (li + 1) % lines.length; wait = 300; }
      setTimeout(tick, wait);
    };
    tick();
  }
  document.getElementById('positioning').textContent = d.profile.positioning;
  const s = d.profile.stats;
  const stats = [
    ['1,000+', 'SLA tickets managed'], ['250+', 'users supported'], [String(s.repos), 'project repos'],
    [`${roundDown(s.commits)}+`, 'commits in 2026'], [`${roundDown(s.tests)}+`, 'passing tests'],
    [String(d.certs.filter(c => c.status !== 'in-progress').length), 'credentials'],
  ];
  document.getElementById('stats').replaceChildren(...stats.map(([v, l]) => h('div', { class: 'stat' }, h('b', { text: v }), h('span', { text: l }))));
}

function renderJourney(d) {
  const items = [];
  for (const r of d.experience.roles) items.push({ date: r.start, kind: 'role', title: `${r.title} · ${r.company}`, sub: `${monthLabel(r.start)} – ${monthLabel(r.end)} · ${r.city}`, body: r.context });
  for (const c of d.certs.filter(c => c.date)) items.push({ date: c.date.slice(0, 7), kind: 'cert', title: c.name, sub: `${c.issuer} · ${monthLabel(c.date.slice(0, 7))}` });
  items.push({ date: d.experience.education.graduated, kind: 'edu', title: `${d.experience.education.degree}`, sub: `${d.experience.education.school} · ${monthLabel(d.experience.education.graduated)}` });
  for (const p of showcaseProjects(d)) items.push({ date: p.dates.start, kind: 'project', title: p.title, sub: `Project · ${monthLabel(p.dates.start)}`, body: p.tagline, repo: p.repo });
  items.sort((a, b) => b.date.localeCompare(a.date));
  const icon = { role: '💼', cert: '📜', edu: '🎓', project: '🚀' };
  document.getElementById('journey-list').replaceChildren(...items.map(it =>
    h('li', { class: `tl tl-${it.kind}` },
      h('span', { class: 'tl-dot', 'aria-hidden': 'true', text: icon[it.kind] }),
      h('div', { class: 'tl-card' },
        h('strong', { text: it.title }), h('small', { text: it.sub }),
        it.body ? h('p', { text: it.body }) : null,
        it.repo ? h('a', { href: GH + it.repo, target: '_blank', rel: 'noopener', text: 'View on GitHub →' }) : null))));
}

function projectCard(p, open) {
  return h('article', { class: 'card' },
    h('span', { class: 'card-cat', text: CATEGORY_LABELS[p.category] + (p.fork ? ' · fork' : '') }),
    h('h3', {}, h('button', { class: 'card-link', type: 'button', onclick: () => open(p), 'aria-haspopup': 'dialog' }, p.title)),
    h('p', { text: p.tagline }),
    h('div', { class: 'chips' }, p.metrics.slice(0, 3).map(m => h('span', { class: 'chip chip-metric', text: m }))),
    h('div', { class: 'chips' }, p.stack.slice(0, 4).map(s => h('span', { class: 'chip', text: s }))));
}

function renderProjects(d) {
  const state = { category: 'all', query: '' };
  const grid = document.getElementById('project-grid');
  const count = document.getElementById('project-count');
  const dlg = document.getElementById('project-dialog');
  const open = (p) => {
    dlg.querySelector('.dlg-body').replaceChildren(
      h('span', { class: 'card-cat', text: CATEGORY_LABELS[p.category] + (p.fork ? ` · fork of ${p.upstream}` : '') }),
      h('h3', { id: 'dlg-title', text: p.title }),
      h('p', { class: 'lead', text: p.tagline }),
      h('h4', { text: '💡 Why I built it' }), h('p', { text: p.why }),
      h('h4', { text: '📈 Impact' }), h('ul', {}, p.impact.map(i => h('li', { text: i }))),
      h('div', { class: 'chips' }, p.metrics.map(m => h('span', { class: 'chip chip-metric', text: m }))),
      h('div', { class: 'chips' }, p.stack.map(s => h('span', { class: 'chip', text: s }))),
      h('a', { class: 'btn btn-primary', href: GH + p.repo, target: '_blank', rel: 'noopener', text: 'Open on GitHub ↗' }));
    dlg.showModal();
  };
  dlg.querySelector('.dlg-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  const draw = () => {
    const list = filterProjects(d.projects, state);
    grid.replaceChildren(...(list.length ? list.map(p => projectCard(p, open)) : [h('p', { class: 'empty', text: 'No projects match. Try another word.' })]));
    count.textContent = `${list.length} of ${d.projects.length} projects`;
  };
  const cats = ['all', ...Object.keys(CATEGORY_LABELS).filter(c => d.projects.some(p => p.category === c))];
  const chipBar = document.getElementById('project-filters');
  chipBar.replaceChildren(...cats.map(c => h('button', {
    class: 'filter', type: 'button', 'aria-pressed': String(c === 'all'), 'data-cat': c,
    onclick: (e) => { state.category = c; chipBar.querySelectorAll('.filter').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); draw(); },
  }, c === 'all' ? `All (${d.projects.length})` : `${CATEGORY_LABELS[c]} (${d.projects.filter(p => p.category === c).length})`)));
  document.getElementById('project-search').addEventListener('input', (e) => { state.query = e.target.value; draw(); });
  draw();
}

function renderSkills(d) {
  const groups = document.getElementById('skill-groups');
  const panel = document.getElementById('skill-usage');
  const show = (name, btn) => {
    groups.querySelectorAll('.skill').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    const u = skillUsage(d.skills, d.projects, d.experience, name);
    const repos = u.projects.slice(0, 8);
    panel.replaceChildren(...kids([
      h('h4', { text: name }),
      u.roles.length ? h('p', {}, h('b', { text: 'Used in: ' }), u.roles.join(' · ')) : h('p', { text: 'From certifications, coursework and personal projects.' }),
      repos.length ? h('p', {}, h('b', { text: 'Projects: ' }), ...repos.flatMap((r, i) => [i ? ' · ' : '', h('a', { href: GH + r, target: '_blank', rel: 'noopener', text: r })]), u.projects.length > 8 ? ` +${u.projects.length - 8} more` : '') : null]));
  };
  groups.replaceChildren(...d.skills.groups.map(g => h('div', { class: 'skill-group' },
    h('h3', { text: `${g.icon} ${g.name}` }),
    h('div', { class: 'chips' }, g.skills.map(s => h('button', { class: 'chip skill', type: 'button', 'aria-pressed': 'false', onclick: (e) => show(s.name, e.currentTarget) }, s.name))))));
}

function renderCerts(d) {
  const grid = document.getElementById('cert-grid');
  const toggle = document.getElementById('cert-toggle');
  let all = false;
  const draw = () => {
    const list = all ? d.certs : d.certs.filter(c => c.key);
    grid.replaceChildren(...list.map(c => h('a', {
      class: `cert ${c.status}`, href: c.verify || (c.file ? CERT_PAGE + c.file : '#certs'), target: c.file || c.verify ? '_blank' : null, rel: 'noopener',
    },
      c.thumb ? h('img', { src: CERT_THUMBS + c.thumb.replace('thumbnails/', ''), alt: '', loading: 'lazy', width: '330', height: '255' }) : h('div', { class: 'cert-ph', text: c.status === 'in-progress' ? '📚' : '📜' }),
      h('strong', { text: c.name }),
      h('small', { text: `${c.issuer}${c.date ? ' · ' + monthLabel(c.date.slice(0, 7)) : ''}${c.status === 'in-progress' ? ' · in progress' : ''}${c.status === 'file-coming-soon' ? ' · file coming soon' : ''}` }))));
    toggle.textContent = all ? 'Show highlights' : 'Show all certifications';
  };
  toggle.addEventListener('click', () => { all = !all; draw(); });
  draw();
}

function renderExperience(d) {
  document.getElementById('exp-highlights').replaceChildren(...d.experience.highlights.map(x => h('div', { class: 'stat' }, h('b', { text: x.value }), h('span', { text: x.label }))));
  document.getElementById('exp-list').replaceChildren(...d.experience.roles.map((r, i) => h('details', { class: 'role', open: i === 0 },
    h('summary', {}, h('span', { class: 'role-title', text: `${r.title} · ${r.company}` }), h('span', { class: 'role-when', text: `${monthLabel(r.start)} – ${monthLabel(r.end)} · ${r.city}` })),
    h('p', { class: 'lead', text: r.context }),
    r.themes.map(t => [h('h4', { text: t.name }), h('ul', {}, t.bullets.map(b => h('li', {}, rich(b))))]),
    h('div', { class: 'chips' }, r.tools.map(x => h('span', { class: 'chip', text: x }))))));
}

function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (_) { /* storage blocked */ }
  if (saved) root.dataset.theme = saved;
  btn.addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (_) { /* ignore */ }
  });
}

function initTerminal(d) {
  const term = NS.createTerminal(d);
  const box = document.getElementById('terminal');
  const out = document.getElementById('term-out');
  const input = document.getElementById('term-input');
  const history = []; let hi = 0;
  const print = (lines, cls) => { for (const l of lines) out.append(h('div', { class: cls || '', text: l })); out.scrollTop = out.scrollHeight; };
  const openTerm = () => { box.hidden = false; input.focus(); if (!out.childElementCount) print([`Welcome, visitor. Type 'help' to look around.`], 'muted'); };
  const closeTerm = () => { box.hidden = true; document.getElementById('term-open').focus(); };
  document.getElementById('term-open').addEventListener('click', () => (box.hidden ? openTerm() : closeTerm()));
  document.getElementById('term-close').addEventListener('click', closeTerm);
  document.addEventListener('keydown', (e) => {
    if (shouldToggleTerminal(e, { dialogOpen: !!document.querySelector('dialog[open]') })) { e.preventDefault(); box.hidden ? openTerm() : closeTerm(); }
    else if (e.key === 'Escape' && !box.hidden) closeTerm();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const line = input.value; input.value = '';
      if (line.trim()) { history.push(line); hi = history.length; }
      print([`$ ${line}`], 'cmd');
      const res = term.run(line);
      print(res.out);
      if (res.action?.type === 'clear') out.replaceChildren();
      if (res.action?.type === 'exit') closeTerm();
      if (res.action?.type === 'open') {
        if (res.action.url.startsWith('#')) { closeTerm(); location.hash = res.action.url; }
        else window.open(res.action.url, '_blank', 'noopener');
      }
    } else if (e.key === 'ArrowUp' && hi > 0) { hi -= 1; input.value = history[hi]; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { hi = Math.min(history.length, hi + 1); input.value = history[hi] || ''; e.preventDefault(); }
  });
}

function init() {
  const d = globalThis.SHOWCASE;
  if (!d || !Array.isArray(d.projects) || !d.projects.length) {
    document.querySelector('main').replaceChildren(h('p', { class: 'empty' },
      'Portfolio data failed to load. See ', h('a', { href: 'https://github.com/Ark310/portfolio', text: 'github.com/Ark310/portfolio' }), '.'));
    return;
  }
  initTheme();
  renderHero(d); renderJourney(d); renderProjects(d); renderSkills(d); renderCerts(d); renderExperience(d); initTerminal(d);
  document.getElementById('year').textContent = String(new Date().getFullYear());
}

NS.init = init;
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}
})();
