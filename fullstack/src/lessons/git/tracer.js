TRACE.register('git', {
  inputs: [
    {
      id: 'cmds', label: 'Git commands, one per line', type: 'textarea', rows: 10,
      value: 'git commit -m "Add profile page"\n' +
        'git commit -m "Add photo"\n' +
        'git switch -c contact-form\n' +
        'git commit -m "Add contact form"\n' +
        'git switch main\n' +
        'git commit -m "Fix typo in heading"\n' +
        'git switch contact-form\n' +
        'git commit -m "Check email is filled in"\n' +
        'git switch main\n' +
        'git merge contact-form'
    }
  ],
  run(inp, T) {
    const lines = T.lines(inp.cmds);
    T.check(lines.length >= 1, 'Type at least one command, like: git commit -m "First page"');
    T.check(lines.length <= 20, 'Use 20 commands or fewer so the picture stays readable.');

    const commits = [];            // {id, msg, parents: [ids], lane}
    const byId = {};
    const tips = { main: null };    // branch name -> commit id (null = no commits yet)
    const order = ['main'];
    let head = 'main';
    const LETTERS = 'ABCDEFGHIJKLMNOP';
    const frames = [];

    const reach = id => {
      const seen = new Set();
      const stack = id ? [id] : [];
      while (stack.length) {
        const c = stack.pop();
        if (seen.has(c)) continue;
        seen.add(c);
        byId[c].parents.forEach(p => stack.push(p));
      }
      return seen;
    };
    const isAncestor = (a, b) => reach(b).has(a);
    const history = b => commits.filter(c => reach(tips[b]).has(c.id)).map(c => c.id);

    function picture(note, hl, extra) {
      const f = { note };
      if (commits.length) {
        const cls = {};
        const cells = order.map((b, r) => commits.map((c, j) => {
          if (c.lane !== b) { cls[r + ',' + j] = 'dim'; return ''; }
          if (hl && hl.id === c.id) cls[r + ',' + j] = hl.cls;
          return c.id;
        }));
        f.table = { title: 'commit graph: one row per branch, time goes left to right', rowLabels: order, cells, cls };
      }
      f.arrays = order.map(b => {
        const h = history(b);
        const cls = {}, ptrs = {};
        if (h.length) { cls[h.length - 1] = 'win'; if (b === head) ptrs[h.length - 1] = 'HEAD'; }
        if (hl) { const k = h.indexOf(hl.id); if (k >= 0) cls[k] = hl.cls; }
        return { label: `${b}${b === head ? ' (you are here)' : ''}: commits it contains, oldest first`, values: h, cls, ptrs, idx: false };
      });
      const vars = { HEAD: head };
      order.forEach(b => { vars[b + ' points to'] = tips[b] || 'nothing yet'; });
      f.vars = Object.assign(vars, extra || {});
      return f;
    }

    function newCommit(msg, parents) {
      T.check(commits.length < LETTERS.length, `This player keeps at most ${LETTERS.length} commits. Use fewer commit lines.`);
      const c = { id: LETTERS[commits.length], msg, parents, lane: head };
      commits.push(c);
      byId[c.id] = c;
      tips[head] = c.id;
      return c;
    }

    frames.push(picture('<code>git init</code> has made an empty repository. You are on the branch <b>main</b>, which has no commits yet. Each command below changes this picture.'));

    lines.forEach((raw, i) => {
      const n = i + 1;
      const line = raw.replace(/^git\s+/i, '').trim();
      let m;
      if ((m = line.match(/^commit\s+(?:-a\s+)?-a?m\s+(.+)$/))) {
        const msg = m[1].replace(/^["']|["']$/g, '').trim().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        T.check(msg !== '', `Line ${n}: give the commit a message, like git commit -m "Add footer"`);
        const parent = tips[head];
        const c = newCommit(msg, parent ? [parent] : []);
        frames.push(picture(
          `<code>git commit -m "${msg}"</code> saves a snapshot of your staged files as commit <b>${c.id}</b> on <b>${head}</b>. ` +
          (parent ? `Its parent is ${parent}, the commit before it. The label <b>${head}</b> moves forward to ${c.id}.` : 'It is the very first commit, so it has no parent.'),
          { id: c.id, cls: 'cur' }, { 'new commit': `${c.id}: ${msg}` }));
      } else if ((m = line.match(/^add\s+(.+)$/))) {
        frames.push(picture(`<code>git add ${m[1]}</code> puts your changes in the <b>staging area</b>, the box of changes for the next commit. The graph does not change until you commit.`));
      } else if ((m = line.match(/^(?:switch\s+-[cC]|checkout\s+-b|branch)\s+(\S+)$/))) {
        const name = m[1];
        const moves = !/^branch\s/.test(line);
        T.check(/^[A-Za-z0-9._\/-]+$/.test(name), `Line ${n}: a branch name can use letters, digits, dots, dashes and slashes, like feature/login`);
        T.check(!(name in tips), `Line ${n}: a branch called ${name} already exists. To move to it, use git switch ${name}`);
        T.check(tips[head], `Line ${n}: make a first commit before creating a branch, so the new branch has something to point at.`);
        T.check(order.length < 4, `Line ${n}: this player shows at most 4 branches.`);
        tips[name] = tips[head];
        order.push(name);
        const from = head;
        if (moves) head = name;
        frames.push(picture(
          `<code>git ${line}</code> creates a new label <b>${name}</b> pointing at the same commit as ${from} (${tips[name]}). No files are copied: a branch is just a name for a commit. ` +
          (moves ? `You also move onto it, so new commits will go on <b>${name}</b>.` : `You stay on <b>${from}</b>; type git switch ${name} to move onto it.`)));
      } else if ((m = line.match(/^(?:switch|checkout)\s+(\S+)$/))) {
        const name = m[1];
        T.check(name in tips, `Line ${n}: there is no branch called ${name}. Create it with git switch -c ${name}`);
        const was = head;
        head = name;
        frames.push(picture(
          name === was ? `You are already on <b>${name}</b>, so nothing changes.`
            : `<code>git ${line}</code> moves you from ${was} to <b>${name}</b>. HEAD now points at ${name}, and the files in your folder change to match commit ${tips[name]}.`));
      } else if ((m = line.match(/^merge\s+(\S+)$/))) {
        const other = m[1];
        T.check(other in tips, `Line ${n}: there is no branch called ${other} to merge.`);
        const t = tips[head], o = tips[other];
        T.check(t && o, `Line ${n}: both branches need at least one commit before a merge.`);
        if (other === head || o === t || isAncestor(o, t)) {
          frames.push(picture(`<code>git merge ${other}</code>: every commit of ${other} is already in <b>${head}</b>, so Git says "Already up to date" and nothing changes.`));
        } else if (isAncestor(t, o)) {
          tips[head] = o;
          frames.push(picture(
            `<code>git merge ${other}</code>: <b>${head}</b> has not moved since ${other} split off, so Git simply slides the label ${head} forward to ${o}. This is a <b>fast-forward</b>: no new commit is needed.`,
            { id: o, cls: 'ok' }));
        } else {
          const c = newCommit(`Merge branch '${other}'`, [t, o]);
          frames.push(picture(
            `<code>git merge ${other}</code>: both branches have new work, so Git makes a <b>merge commit</b> ${c.id} with <b>two parents</b>, ${t} (from ${head}) and ${o} (from ${other}). Now <b>${head}</b> contains the work of both. If the two sides had changed the same lines of a file, Git would stop here and ask you to fix a <b>merge conflict</b> first.`,
            { id: c.id, cls: 'ok' }, { 'merge commit': `${c.id}, parents ${t} and ${o}` }));
        }
      } else {
        T.check(false, `Line ${n}: "${raw}" is not a command this player knows. Use git commit -m "message", git switch name, git switch -c name, git branch name, git add . or git merge name.`);
      }
    });

    const log = history(head).slice().reverse();
    T.check(log.length > 0, 'There are no commits yet. Add a line like: git commit -m "First page"');
    frames.push({
      note: `<code>git log --oneline</code> on <b>${head}</b> lists the commits it contains, newest first. In real Git each commit has a long ID such as <code>3f9a2c1…</code>; the player uses letters to keep it short.`,
      table: { title: `git log --oneline (on ${head})`, colLabels: ['commit', 'message'], cells: log.map(id => [id, byId[id].msg]), cls: { '0,0': 'win', '0,1': 'win' } },
      vars: { HEAD: head, commits: log.length },
      done: true, result: `${head} has ${log.length} commit${log.length > 1 ? 's' : ''}: ${log.slice().reverse().join(' ')}`, resultLabel: 'History'
    });
    return frames;
  }
});
