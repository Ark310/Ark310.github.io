import test from 'node:test'; import assert from 'node:assert/strict';
import '../assets/js/terminal.js';
import '../assets/js/app.js';
const { shouldToggleTerminal, skillUsage } = globalThis.Showcase;
const P = [{ repo: 'a', title: 'KB', category: 'ai', tagline: 'rag', stack: ['Python'] },
           { repo: 'b', title: 'Rep', category: 'reporting', tagline: 'excel', stack: ['pandas'] }];
test('tilde toggles on body', () => assert.equal(shouldToggleTerminal({ key: '~', target: { tagName: 'BODY' } }), true));
test('backtick toggles on body', () => assert.equal(shouldToggleTerminal({ key: '`', target: { tagName: 'BODY' } }), true));
test('tilde types inside input', () => assert.equal(shouldToggleTerminal({ key: '~', target: { tagName: 'INPUT' } }), false));
test('tilde types in textarea', () => assert.equal(shouldToggleTerminal({ key: '~', target: { tagName: 'TEXTAREA' } }), false));
test('tilde types in contenteditable', () => assert.equal(shouldToggleTerminal({ key: '~', target: { tagName: 'DIV', isContentEditable: true } }), false));
test('other keys ignored', () => assert.equal(shouldToggleTerminal({ key: 'a', target: { tagName: 'BODY' } }), false));
test('skill usage maps roles and projects', () => {
  const skills = { groups: [{ id: 'd', name: 'Data', skills: [{ name: 'pandas', where: ['york-eep', 'projects:reporting'] }] }] };
  const exp = { roles: [{ id: 'york-eep', title: 'BSC', company: 'York University' }] };
  const u = skillUsage(skills, P, exp, 'pandas');
  assert.deepEqual(u.roles, ['BSC · York University']); assert.deepEqual(u.projects, ['b']);
});
test('unknown skill gives empty usage', () => assert.deepEqual(skillUsage({ groups: [] }, P, { roles: [] }, 'x'), { roles: [], projects: [] }));
test('kids deep-flattens nested children and drops null/false', () => {
  const { kids } = globalThis.Showcase;
  assert.deepEqual(kids([['a', ['b', null]], false, [[['c']]], undefined, 0]), ['a', 'b', 'c', 0]);
});
test('tilde is ignored while a modal dialog is open', () =>
  assert.equal(shouldToggleTerminal({ key: '~', target: { tagName: 'BUTTON' } }, { dialogOpen: true }), false));
test('tilde still toggles when no dialog is open', () =>
  assert.equal(shouldToggleTerminal({ key: '~', target: { tagName: 'BUTTON' } }, { dialogOpen: false }), true));
const S = globalThis.Showcase;
test('menuReducer collapses, opens and closes the drawer', () => {
  const s0 = { collapsed: false, drawerOpen: false };
  assert.deepEqual(S.menuReducer(s0, 'toggleCollapse'), { collapsed: true, drawerOpen: false });
  const open = S.menuReducer(s0, 'openDrawer');
  assert.equal(open.drawerOpen, true);
  assert.equal(S.menuReducer(open, 'closeDrawer').drawerOpen, false);
  assert.deepEqual(S.menuReducer({ collapsed: true, drawerOpen: true }, 'resizeDesktop'), { collapsed: true, drawerOpen: false });
  assert.deepEqual(S.menuReducer(s0, 'nonsense'), s0);
});
test('trapFocus wraps both ways and recovers from outside focus', () => {
  const items = ['a', 'b', 'c'];
  assert.equal(S.trapFocus(items, 'c', false), 'a');
  assert.equal(S.trapFocus(items, 'a', true), 'c');
  assert.equal(S.trapFocus(items, 'a', false), 'b');
  assert.equal(S.trapFocus(items, 'zzz', false), 'a');
  assert.equal(S.trapFocus([], 'a', false), null);
});
test('fileHref adds index.html only for folder links on file:', () => {
  assert.equal(S.fileHref('../projects/', 'file:'), '../projects/index.html');
  assert.equal(S.fileHref('./?cat=ai', 'file:'), './index.html?cat=ai');
  assert.equal(S.fileHref('projects/?cat=ai,experimental', 'file:'), 'projects/index.html?cat=ai,experimental');
  assert.equal(S.fileHref('../#main', 'file:'), '../index.html#main');
  assert.equal(S.fileHref('../projects/', 'https:'), '../projects/');
  assert.equal(S.fileHref('https://github.com/Ark310/', 'file:'), 'https://github.com/Ark310/');
  assert.equal(S.fileHref('mailto:x', 'file:'), 'mailto:x');
  assert.equal(S.fileHref('#main', 'file:'), '#main');
  assert.equal(S.fileHref('../assets/x.png', 'file:'), '../assets/x.png');
});
test('parseCats keeps known categories once, in known order', () => {
  const known = ['ai', 'automation', 'experimental'];
  assert.deepEqual(S.parseCats('?cat=experimental,zzz,ai,ai', known), ['ai', 'experimental']);
  assert.deepEqual(S.parseCats('', known), []);
  assert.deepEqual(S.parseCats('?q=1', known), []);
  assert.deepEqual(S.parseCats('?cat=', known), []);
});
test('matchCard combines categories and a case-insensitive query', () => {
  const c = { cat: 'ai', search: 'clearscreen fastapi python' };
  assert.equal(S.matchCard(c, [], ''), true);
  assert.equal(S.matchCard(c, ['ai', 'experimental'], 'FASTAPI'), true);
  assert.equal(S.matchCard(c, ['reporting'], 'fastapi'), false);
  assert.equal(S.matchCard(c, [], 'cobol'), false);
});
test('countFrame counts a number up and keeps its punctuation', () => {
  assert.equal(S.countFrame('1,300+', 0.5), '650+');
  assert.equal(S.countFrame('1,300+', 1), '1,300+');
  assert.equal(S.countFrame('40', 1), '40');
  assert.equal(S.countFrame('40', 0), '0');
  assert.equal(S.countFrame('40', 7), '40');
  assert.equal(S.countFrame('40', -1), '0');
  assert.equal(S.countFrame('n/a', 0.5), 'n/a');
});
test('Esc closes only the topmost panel', () => {
  assert.equal(S.escTarget({ drawerOpen: true, termOpen: true }), 'drawer');
  assert.equal(S.escTarget({ drawerOpen: false, termOpen: true }), 'terminal');
  assert.equal(S.escTarget({ drawerOpen: false, termOpen: false }), null);
});
