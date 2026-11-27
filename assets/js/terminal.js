// Terminal mode: pure command interpreter (no DOM), so it can be unit-tested in Node.
// Classic script (not an ES module) so the site also works when opened from file://.
(function () {
const CATEGORIES = ['ai', 'automation', 'reporting', 'docs', 'systems', 'security', 'experimental', 'web'];

function createTerminal(data, opts = {}) {
  const root = opts.root || ''; // relative way back to the site root from the current page
  const byRepo = new Map(data.projects.map(p => [p.repo.toLowerCase(), p]));
  const cmds = {
    help: () => ({ out: [
      'whoami                    who is this?',
      'projects [--<category>]   list projects (' + CATEGORIES.map(c => '--' + c).join(' ') + ')',
      'open <repo>               open a project page',
      'skills [group]            list skills (groups: ' + data.skills.groups.map(g => g.id).join(', ') + ')',
      'experience | journey      work history',
      'certs                     certifications',
      'contact                   how to reach me',
      'clear | exit              tidy up / close the terminal',
      'Psst: try `sudo hire-me` or `coffee`.',
    ] }),
    whoami: () => ({ out: [`${data.profile.name}: ${data.profile.headline}`, data.profile.positioning] }),
    projects: (args) => {
      const cat = (args[0] || '').replace(/^--/, '').toLowerCase();
      const list = data.projects.filter(p => !cat || p.category === cat);
      return { out: list.length ? list.map(p => `${p.repo.padEnd(34)} ${p.tagline}`) : [`no projects in '${cat}'. Categories: ${CATEGORIES.join(', ')}`] };
    },
    skills: (args) => {
      const gs = data.skills.groups.filter(g => !args[0] || g.id === args[0].toLowerCase());
      return { out: gs.length ? gs.map(g => `${g.name}: ${g.skills.map(s => s.name).join(', ')}`) : [`no skill group '${args[0]}'`] };
    },
    experience: () => ({ out: data.experience.roles.map(r => `${r.start} → ${r.end}  ${r.title} · ${r.company}`) }),
    journey: () => ({ out: [...data.experience.roles].reverse().map(r => `${r.start}  ${r.title} · ${r.company}`) }),
    certs: () => ({ out: data.certs.filter(c => c.key).map(c => `${c.status === 'in-progress' ? '…' : '✔'} ${c.name} (${c.issuer})`) }),
    contact: () => ({ out: [`email    ${data.profile.email}`, `linkedin ${data.profile.linkedin || ''}`, `github   ${data.profile.github || ''}`] }),
    open: (args) => {
      const p = byRepo.get((args[0] || '').toLowerCase());
      return p ? { out: [`opening ${p.repo}…`], action: { type: 'open', url: `${root}projects/${p.repo}/` } }
               : { out: [`no such project: ${args[0] || ''}. Try 'projects'.`] };
    },
    clear: () => ({ out: [], action: { type: 'clear' } }),
    exit: () => ({ out: [], action: { type: 'exit' } }),
    coffee: () => ({ out: ['☕ brewing… automation runs on caffeine and passing tests.'] }),
  };
  return {
    run(line) {
      const parts = line.trim().split(/\s+/).filter(Boolean);
      if (!parts.length) return { out: [] };
      const name = parts[0].toLowerCase();
      if (name === 'sudo' && (parts[1] || '').toLowerCase() === 'hire-me') {
        return { out: ['[sudo] permission granted ✅', `Let's talk: ${data.profile.email}`], action: { type: 'open', url: `${root}contact/` } };
      }
      const fn = Object.prototype.hasOwnProperty.call(cmds, name) ? cmds[name] : null;
      return fn ? fn(parts.slice(1)) : { out: [`command not found: ${parts[0]}. Type 'help'.`] };
    },
  };
}

(globalThis.Showcase = globalThis.Showcase || {}).createTerminal = createTerminal;
})();
