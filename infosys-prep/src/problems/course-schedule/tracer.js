TRACE.register('course-schedule', {
  inputs: [
    { id: 'n', label: 'n (number of courses, numbered 0 to n - 1)', value: '6' },
    { id: 'edges', label: 'prerequisite pairs "u v" (u before v), one per line', value: '2 0\n2 1\n0 3\n4 3\n1 5\n3 5', type: 'textarea', rows: 6 }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'n');
    T.check(n >= 1 && n <= 10, 'Use 1 to 10 courses so the steps stay readable.');
    const lines = T.lines(inp.edges);
    T.check(lines.length <= 16, 'Use 16 pairs or fewer.');
    const adj = T.range(n).map(() => []);
    const indeg = Array(n).fill(0);
    lines.forEach(l => {
      const p = T.ints(l, 'Each pair');
      T.check(p.length === 2, `"${l}" should be two course numbers, like 2 0.`);
      T.check(p.every(x => x >= 0 && x < n), `Course numbers must be from 0 to ${n - 1}.`);
      T.check(p[0] !== p[1], 'A course cannot be its own prerequisite.');
      adj[p[0]].push(p[1]);
      indeg[p[1]]++;
    });

    const frames = [];
    const order = [];
    const done = new Set();
    function arrays(ready, nextReady, hl) {
      const cls = {};
      T.range(n).forEach(v => { if (done.has(v)) cls[v] = 'dim'; });
      Object.assign(cls, hl || {});
      return [
        { label: 'indeg (prerequisites still missing)', values: [...indeg], cls },
        { label: 'ready (this round)', values: [...ready], idx: false },
        { label: 'next_ready', values: [...nextReady], idx: false },
        { label: 'order', values: [...order], idx: false }
      ];
    }

    let ready = T.range(n).filter(v => indeg[v] === 0);
    frames.push({
      note: `indeg[v] counts the prerequisites of course v that are not finished yet. The courses with indeg 0 need nothing, so they form round 1: ready = [${ready.join(', ')}].`,
      arrays: arrays(ready, [], Object.fromEntries(ready.map(v => [v, 'ok']))),
      vars: { n, round: 1 }
    });

    let round = 1;
    while (ready.length) {
      ready.sort((x, y) => x - y);
      const nextReady = [];
      for (const u of ready) {
        order.push(u);
        done.add(u);
        const freed = [];
        const lowered = [];
        const hl = { [u]: 'cur' };
        for (const v of adj[u]) {
          indeg[v]--;
          lowered.push(`indeg[${v}] = ${indeg[v]}`);
          if (indeg[v] === 0) { nextReady.push(v); freed.push(v); hl[v] = 'ok'; } else hl[v] = 'cmp';
        }
        let note = `Round ${round}: finish course ${u} and add it to order.`;
        if (!adj[u].length) note += ` No course needs ${u}, so nothing else changes.`;
        else note += ` The courses that need ${u} lose one missing prerequisite: ${lowered.join(', ')}.`;
        if (freed.length) note += ` ${freed.join(' and ')} now ${freed.length === 1 ? 'has' : 'have'} nothing missing, so ${freed.length === 1 ? 'it joins' : 'they join'} next_ready.`;
        frames.push({ note, arrays: arrays(ready, nextReady, hl), vars: { round, u } });
      }
      ready = nextReady;
      round++;
      if (ready.length) {
        frames.push({
          note: `Round ${round - 1} is over. next_ready becomes the new ready list, sorted so that smaller numbers go first: ready = [${[...ready].sort((x, y) => x - y).join(', ')}].`,
          arrays: arrays([...ready].sort((x, y) => x - y), [], Object.fromEntries(ready.map(v => [v, 'ok']))),
          vars: { round }
        });
      }
    }

    const ok = order.length === n;
    const left = T.range(n).filter(v => !done.has(v));
    frames.push({
      note: ok
        ? `No course is waiting, and order holds all ${n} courses. Print Yes, then ${order.join(' ')}.`
        : `ready is empty, but course${left.length === 1 ? '' : 's'} ${left.join(', ')} still ${left.length === 1 ? 'has' : 'have'} missing prerequisites (indeg above 0). They sit in a cycle, or wait for a course in one, so they can never start. Print No.`,
      arrays: arrays([], [], Object.fromEntries(left.map(v => [v, 'bad']))),
      vars: { 'order size': order.length, n },
      done: true,
      result: ok ? 'Yes\n' + order.join(' ') : 'No'
    });
    return frames;
  }
});
