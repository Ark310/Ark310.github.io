// Site behaviour. The pages are static HTML; this only adds the menu, theme, terminal,
// filters, skill look-ups and motion. Classic script (works from file://); pure helpers
// are exported on globalThis.Showcase for the Node tests, and init() only runs with a DOM.
(function () {
const NS = (globalThis.Showcase = globalThis.Showcase || {});
const CATEGORY_LABELS = {
  ai: 'AI & Dev Tools', automation: 'Automation', reporting: 'Reporting', docs: 'Docs & Specs',
  systems: 'Systems', security: 'Security', experimental: 'Experimental', web: 'Web',
};
const DESKTOP = '(min-width: 1024px)';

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

// "a **b** [c](https://x)" -> text, bold and link parts; only https links become links.
function inlineParts(text) {
  const out = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g;
  let pos = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > pos) out.push({ text: text.slice(pos, m.index), bold: false });
    out.push(m[1] !== undefined ? { text: m[1], bold: true } : { text: m[2], bold: false, href: m[3] });
    pos = re.lastIndex;
  }
  if (pos < text.length) out.push({ text: text.slice(pos), bold: false });
  return out.filter(p => p.text);
}

// 3496 -> '3,400' (round down to the hundred so the '+' stays true)
function roundDown(n) {
  return (Math.floor(n / 100) * 100).toLocaleString('en');
}

// Children may be nested arrays; flatten fully and drop null/false.
function kids(children) {
  return children.flat(Infinity).filter(c => c != null && c !== false);
}

function monthLabel(ym) {
  if (!ym || ym === 'Present') return 'Present';
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleString('en', { month: 'short', year: 'numeric' });
}

// The profile's featured projects, in order (the profile, hub and journey share one list).
function showcaseProjects(d) {
  const by = new Map(d.projects.map(p => [p.repo, p]));
  return ((d.profile || {}).profileFeatured || []).map(r => by.get(r)).filter(Boolean);
}

// Side menu state: the desktop rail can collapse; below 1024 px the menu is a drawer.
function menuReducer(state, action) {
  switch (action) {
    case 'toggleCollapse': return { ...state, collapsed: !state.collapsed };
    case 'openDrawer': return { ...state, drawerOpen: true };
    case 'closeDrawer':
    case 'resizeDesktop': return { ...state, drawerOpen: false };
    default: return state;
  }
}

// Next element to focus when Tab (or Shift+Tab) is pressed inside an open drawer.
function trapFocus(items, current, shift) {
  if (!items.length) return null;
  const i = items.indexOf(current);
  if (i < 0) return items[0];
  return items[(i + (shift ? items.length - 1 : 1)) % items.length];
}

// On file:// a folder link opens a directory listing, so point it at the folder's index.html.
function fileHref(href, protocol) {
  if (protocol !== 'file:' || /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href)) return href;
  const cut = href.search(/[?#]/);
  const path = cut < 0 ? href : href.slice(0, cut);
  const rest = cut < 0 ? '' : href.slice(cut);
  return path.endsWith('/') ? `${path}index.html${rest}` : href;
}

// '?cat=experimental,ai' -> ['ai', 'experimental'] (known ones only, in known order)
function parseCats(search, known) {
  const raw = new URLSearchParams(search || '').get('cat') || '';
  const want = new Set(raw.split(',').map(s => s.trim().toLowerCase()));
  return known.filter(c => want.has(c));
}

function matchCard(card, cats, query) {
  if (cats.length && !cats.includes(card.cat)) return false;
  const q = (query || '').trim().toLowerCase();
  return !q || card.search.includes(q);
}

// The text a counting-up number shows at progress t (0..1): '1,300+' at 0.5 -> '650+'.
function countFrame(finalText, t) {
  const m = /^(\D*)([\d,]+)(.*)$/.exec(finalText);
  if (!m) return finalText;
  const k = Math.min(1, Math.max(0, t));
  if (k === 1) return finalText;
  const n = Math.round(Number(m[2].replace(/,/g, '')) * k);
  return `${m[1]}${n.toLocaleString('en')}${m[3]}`;
}

Object.assign(NS, {
  showcaseProjects, filterProjects, shouldToggleTerminal, skillUsage, inlineParts, monthLabel, roundDown, kids,
  menuReducer, trapFocus, fileHref, parseCats, matchCard, countFrame, CATEGORY_LABELS,
});

// ---------- DOM ----------

const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (_) { /* storage blocked */ } },
};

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

function link(href, text) {
  return h('a', { href: fileHref(href, location.protocol), text });
}

function initTheme() {
  const root = document.documentElement;
  const btn = $('#theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    store.set('theme', root.dataset.theme);
  });
}

function initMenu() {
  const menu = $('#menu'), openBtn = $('#menu-open'), collapse = $('#menu-collapse'), scrim = $('#scrim');
  if (!menu || !openBtn) return;
  const desktop = window.matchMedia(DESKTOP);
  let state = { collapsed: store.get('menu-collapsed') === '1', drawerOpen: false };
  const outside = () => $$('main, footer.foot, header.nav .brand, header.nav .nav-actions');
  const apply = (focus) => {
    document.body.classList.toggle('menu-collapsed', state.collapsed);
    document.body.classList.toggle('drawer-open', state.drawerOpen);
    if (collapse) {
      collapse.setAttribute('aria-pressed', String(state.collapsed));
      collapse.setAttribute('aria-label', state.collapsed ? 'Expand menu' : 'Collapse menu');
    }
    openBtn.setAttribute('aria-expanded', String(state.drawerOpen));
    openBtn.setAttribute('aria-label', state.drawerOpen ? 'Close menu' : 'Open menu');
    scrim.hidden = !state.drawerOpen;
    for (const el of outside()) el.inert = state.drawerOpen;
    if (focus === 'menu') ($('a', menu) || menu).focus();
    if (focus === 'button') openBtn.focus();
  };
  const go = (action, focus) => { state = menuReducer(state, action); apply(focus); };
  if (collapse) {
    collapse.hidden = false;
    collapse.addEventListener('click', () => { go('toggleCollapse'); store.set('menu-collapsed', state.collapsed ? '1' : '0'); });
  }
  openBtn.addEventListener('click', () => (state.drawerOpen ? go('closeDrawer', 'button') : go('openDrawer', 'menu')));
  scrim.addEventListener('click', () => go('closeDrawer', 'button'));
  document.addEventListener('keydown', (e) => {
    if (!state.drawerOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); go('closeDrawer', 'button'); }
    else if (e.key === 'Tab') {
      const items = [openBtn, ...$$('a, button', menu).filter(el => el.offsetParent !== null)];
      const next = trapFocus(items, document.activeElement, e.shiftKey);
      if (next) { e.preventDefault(); next.focus(); }
    }
  });
  desktop.addEventListener('change', (e) => { if (e.matches && state.drawerOpen) go('resizeDesktop'); });
  apply();
}

function initFileLinks() {
  if (location.protocol !== 'file:') return;
  for (const a of $$('a[href]')) a.setAttribute('href', fileHref(a.getAttribute('href'), 'file:'));
}

function initTerminal(d, root) {
  const box = $('#terminal'), out = $('#term-out'), input = $('#term-input'), opener = $('#term-open');
  if (!box || !d || !NS.createTerminal) { if (opener) opener.hidden = true; return; }
  const term = NS.createTerminal(d, { root });
  const history = []; let hi = 0;
  const print = (lines, cls) => { for (const l of lines) out.append(h('div', { class: cls || '', text: l })); out.scrollTop = out.scrollHeight; };
  const openTerm = () => { box.hidden = false; input.focus(); if (!out.childElementCount) print([`Welcome, visitor. Type 'help' to look around.`], 'muted'); };
  const closeTerm = () => { box.hidden = true; opener.focus(); };
  opener.addEventListener('click', () => (box.hidden ? openTerm() : closeTerm()));
  $('#term-close').addEventListener('click', closeTerm);
  document.addEventListener('keydown', (e) => {
    const drawer = document.body.classList.contains('drawer-open');
    if (shouldToggleTerminal(e, { dialogOpen: drawer })) { e.preventDefault(); box.hidden ? openTerm() : closeTerm(); }
    else if (e.key === 'Escape' && !box.hidden) closeTerm();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const line = input.value; input.value = '';
      if (line.trim()) { history.push(line); hi = history.length; }
      print([`$ ${line}`], 'cmd');
      const res = term.run(line);
      print(res.out);
      const act = res.action || {};
      if (act.type === 'clear') out.replaceChildren();
      if (act.type === 'exit') closeTerm();
      if (act.type === 'open') {
        if (/^https?:/.test(act.url)) window.open(act.url, '_blank', 'noopener');
        else location.href = fileHref(act.url, location.protocol);
      }
    } else if (e.key === 'ArrowUp' && hi > 0) { hi -= 1; input.value = history[hi]; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { hi = Math.min(history.length, hi + 1); input.value = history[hi] || ''; e.preventDefault(); }
  });
}

function initSkills(d, root) {
  const panel = $('#skill-usage');
  const chips = $$('.chip.skill[data-skill]');
  if (!panel || !chips.length || !d) return;
  const show = (btn) => {
    chips.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    const name = btn.dataset.skill;
    const u = skillUsage(d.skills, d.projects, d.experience, name);
    const repos = u.projects.slice(0, 8);
    panel.hidden = false;
    panel.replaceChildren(...kids([
      h('h3', { text: name }),
      u.roles.length ? h('p', {}, h('b', { text: 'Used in: ' }), u.roles.join(' · '))
        : h('p', { text: 'From certifications, coursework and personal projects.' }),
      repos.length ? h('p', {}, h('b', { text: 'Projects: ' }),
        ...repos.flatMap((r, i) => [i ? ' · ' : '', link(`${root}projects/${r}/`, r)]),
        u.projects.length > 8 ? ` +${u.projects.length - 8} more` : '') : null]));
  };
  chips.forEach(b => b.addEventListener('click', () => show(b)));
}

function initProjects() {
  const grid = $('#project-grid'), bar = $('#project-filters'), search = $('#project-search');
  if (!grid || !bar) return;
  const cards = $$('.card', grid).map(el => ({ el, cat: el.dataset.cat, search: el.dataset.search || '' }));
  const known = Object.keys(CATEGORY_LABELS).filter(c => cards.some(x => x.cat === c));
  const state = { cats: parseCats(location.search, known), query: '' };
  const count = $('#project-count'), empty = $('#project-empty');
  const draw = () => {
    let shown = 0;
    for (const c of cards) { const ok = matchCard(c, state.cats, state.query); c.el.hidden = !ok; shown += ok ? 1 : 0; }
    count.textContent = shown === cards.length ? `${cards.length} projects` : `${shown} of ${cards.length} projects`;
    empty.hidden = shown > 0;
    for (const b of $$('.filter', bar)) {
      const c = b.dataset.cat;
      b.setAttribute('aria-pressed', String(c === 'all' ? !state.cats.length : state.cats.includes(c)));
    }
    try {
      history.replaceState(null, '', state.cats.length ? `?cat=${state.cats.join(',')}` : location.pathname);
    } catch (_) { /* some file:// contexts refuse; the filter still works */ }
  };
  const toggle = (c) => {
    if (c === 'all') state.cats = [];
    else state.cats = state.cats.includes(c) ? state.cats.filter(x => x !== c) : known.filter(x => x === c || state.cats.includes(x));
    draw();
  };
  bar.replaceChildren(
    h('button', { class: 'filter', type: 'button', 'data-cat': 'all', onclick: () => toggle('all') }, `All (${cards.length})`),
    ...known.map(c => h('button', { class: 'filter', type: 'button', 'data-cat': c, onclick: () => toggle(c) },
      `${CATEGORY_LABELS[c]} (${cards.filter(x => x.cat === c).length})`)));
  if (search) search.addEventListener('input', () => { state.query = search.value; draw(); });
  draw();
}

function initTyped() {
  const typed = $('#typed');
  if (!typed || reduceMotion()) return;
  const lines = (typed.dataset.lines || typed.textContent).split('|').filter(Boolean);
  let li = 0, ci = lines[0].length, del = true;
  const tick = () => {
    const w = lines[li];
    ci += del ? -1 : 1;
    typed.textContent = w.slice(0, ci);
    let wait = del ? 35 : 70;
    if (!del && ci === w.length) { del = true; wait = 1600; }
    else if (del && ci === 0) { del = false; li = (li + 1) % lines.length; wait = 300; }
    setTimeout(tick, wait);
  };
  setTimeout(tick, 1600);
}

function onceVisible(els, fn) {
  if (!('IntersectionObserver' in window)) { els.forEach(fn); return; }
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) { io.unobserve(en.target); fn(en.target); }
  }, { threshold: 0.2 });
  els.forEach(el => io.observe(el));
}

function initCountUp() {
  const nums = $$('.proof b[data-count]');
  if (!nums.length || reduceMotion()) return;
  onceVisible(nums, (el) => {
    const final = el.dataset.count, t0 = performance.now(), ms = 900;
    const step = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      el.textContent = countFrame(final, 1 - Math.pow(1 - t, 3));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function initReveal() {
  const els = $$('.reveal');
  if (!els.length || reduceMotion() || !('IntersectionObserver' in window)) return;
  els.forEach(el => el.classList.add('pre'));
  onceVisible(els, el => el.classList.add('in'));
}

function init() {
  const d = globalThis.SHOWCASE;
  const ok = d && Array.isArray(d.projects) && d.projects.length;
  const root = document.body.dataset.root || '';
  initFileLinks(); initTheme(); initMenu(); initTerminal(ok ? d : null, root);
  initSkills(ok ? d : null, root); initProjects(); initTyped(); initCountUp(); initReveal();
}

NS.init = init;
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}
})();
