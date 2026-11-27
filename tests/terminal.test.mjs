import test from 'node:test'; import assert from 'node:assert/strict';
import '../assets/js/terminal.js';
const { createTerminal } = globalThis.Showcase;
const data = { profile: { name: 'Abdul', headline: 'h', positioning: 'p', email: 'e@x' },
  projects: [{ repo: 'a', title: 'A', category: 'ai', tagline: 't' }, { repo: 'b', title: 'B', category: 'reporting', tagline: 'u' }],
  skills: { groups: [{ id: 'ai', name: 'AI', skills: [{ name: 'RAG', where: [] }] }] },
  experience: { roles: [{ id: 'apple', title: 'Technical Specialist', company: 'Apple', start: '2026-08', end: 'Present' }] }, certs: [] };
const t = createTerminal(data);
test('help lists commands', () => assert.match(t.run('help').out.join('\n'), /projects/));
test('projects filter', () => { const o = t.run('projects --ai').out.join('\n'); assert.match(o, /\ba\b/); assert.doesNotMatch(o, /\bb\b/); });
test('open known repo goes to its project page', () => {
  assert.equal(t.run('open a').action.url, 'projects/a/');
  assert.equal(createTerminal(data, { root: '../../' }).run('open A').action.url, '../../projects/a/');
});
test('sudo hire-me goes to the contact page', () => assert.equal(createTerminal(data, { root: '../' }).run('sudo hire-me').action.url, '../contact/'));
test('open unknown repo', () => assert.match(t.run('open zzz').out[0], /no such project/));
test('unknown command', () => assert.match(t.run('rm -rf /').out[0], /command not found: rm/));
test('blank line is harmless', () => assert.deepEqual(t.run('   ').out, []));
test('clear action', () => assert.equal(t.run('clear').action.type, 'clear'));
test('commands are case-insensitive', () => assert.match(t.run('WHOAMI').out[0], /Abdul/));
