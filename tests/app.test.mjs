import test from 'node:test'; import assert from 'node:assert/strict';
import '../assets/js/terminal.js';
import '../assets/js/app.js';
const { filterProjects, shouldToggleTerminal, skillUsage, inlineParts } = globalThis.Showcase;
const P = [{ repo: 'a', title: 'KB', category: 'ai', tagline: 'rag', stack: ['Python'] },
           { repo: 'b', title: 'Rep', category: 'reporting', tagline: 'excel', stack: ['pandas'] }];
test('filter by category', () => assert.deepEqual(filterProjects(P, { category: 'ai', query: '' }).map(p => p.repo), ['a']));
test('filter by query in stack', () => assert.deepEqual(filterProjects(P, { category: 'all', query: 'PANDAS' }).map(p => p.repo), ['b']));
test('empty query + all returns everything', () => assert.equal(filterProjects(P, { category: 'all', query: '  ' }).length, 2));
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
test('inlineParts splits **bold** without HTML', () => assert.deepEqual(
  inlineParts('a **b** <c>'), [{ text: 'a ', bold: false }, { text: 'b', bold: true }, { text: ' <c>', bold: false }]));
test('roundDown keeps the plus honest and adds separators', () => {
  const { roundDown } = globalThis.Showcase;
  assert.equal(roundDown(3496), '3,400'); assert.equal(roundDown(1059), '1,000'); assert.equal(roundDown(99), '0');
});
test('kids deep-flattens nested children and drops null/false', () => {
  const { kids } = globalThis.Showcase;
  assert.deepEqual(kids([['a', ['b', null]], false, [[['c']]], undefined, 0]), ['a', 'b', 'c', 0]);
});
test('tilde is ignored while a modal dialog is open', () =>
  assert.equal(shouldToggleTerminal({ key: '~', target: { tagName: 'BUTTON' } }, { dialogOpen: true }), false));
test('tilde still toggles when no dialog is open', () =>
  assert.equal(shouldToggleTerminal({ key: '~', target: { tagName: 'BUTTON' } }, { dialogOpen: false }), true));
test('showcaseProjects follows profile.profileFeatured order, ignoring unknown repos', () => {
  const { showcaseProjects } = globalThis.Showcase;
  assert.deepEqual(showcaseProjects({ projects: P, profile: { profileFeatured: ['b', 'ghost', 'a'] } }).map(p => p.repo), ['b', 'a']);
  assert.deepEqual(showcaseProjects({ projects: P, profile: {} }), []);
});
