TRACE.register('course-schedule', {
  inputs: [
    { id: 'n', label: 'n (number of courses, numbered 0 to n - 1)', value: '6' },
    { id: 'edges', label: 'pairs "before after" (finish before first), one per line', value: '2 0\n2 1\n0 3\n4 3\n1 5\n3 5', type: 'textarea', rows: 6 }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'n');
    T.check(n >= 1 && n <= 10, 'Use 1 to 10 courses so the steps stay readable.');
    const lines = T.lines(inp.edges);
    T.check(lines.length <= 16, 'Use 16 pairs or fewer.');
    const unlocks = T.range(n).map(() => []);
    const missing = Array(n).fill(0);
    lines.forEach(line => {
      const pair = T.ints(line, 'Each pair');
      T.check(pair.length === 2, `"${line}" should be two course numbers, like 2 0.`);
      T.check(pair.every(course => course >= 0 && course < n), `Course numbers must be from 0 to ${n - 1}.`);
      T.check(pair[0] !== pair[1], 'A course cannot be its own prerequisite.');
      unlocks[pair[0]].push(pair[1]);
      missing[pair[1]]++;
    });

    const frames = [];
    const order = [];
    const done = new Set();
    function arrays(ready, nextReady, hl) {
      const cls = {};
      T.range(n).forEach(course => { if (done.has(course)) cls[course] = 'dim'; });
      Object.assign(cls, hl || {});
      return [
        { label: 'missing (prerequisites not finished yet)', values: [...missing], cls },
        { label: 'ready (this round)', values: [...ready], idx: false },
        { label: 'next_ready', values: [...nextReady], idx: false },
        { label: 'order', values: [...order], idx: false }
      ];
    }

    let ready = T.range(n).filter(course => missing[course] === 0);
    frames.push({
      note: `missing[course] counts the prerequisites of that course that are not finished yet. The courses with missing = 0 need nothing, so they form round 1: ready = [${ready.join(', ')}].`,
      arrays: arrays(ready, [], Object.fromEntries(ready.map(course => [course, 'ok']))),
      vars: { n, round: 1 }
    });

    let round = 1;
    while (ready.length) {
      ready.sort((first, second) => first - second);
      const nextReady = [];
      for (const course of ready) {
        order.push(course);
        done.add(course);
        const freed = [];
        const lowered = [];
        const hl = { [course]: 'cur' };
        for (const later of unlocks[course]) {
          missing[later]--;
          lowered.push(`missing[${later}] = ${missing[later]}`);
          if (missing[later] === 0) { nextReady.push(later); freed.push(later); hl[later] = 'ok'; } else hl[later] = 'cmp';
        }
        let note = `Round ${round}: finish course ${course} and add it to order.`;
        if (!unlocks[course].length) note += ` No course needs ${course}, so nothing else changes.`;
        else note += ` The courses that need ${course} have one less missing prerequisite: ${lowered.join(', ')}.`;
        if (freed.length) note += ` ${freed.join(' and ')} now ${freed.length === 1 ? 'has' : 'have'} nothing missing, so ${freed.length === 1 ? 'it joins' : 'they join'} next_ready.`;
        frames.push({ note, arrays: arrays(ready, nextReady, hl), vars: { round, course } });
      }
      ready = nextReady;
      round++;
      if (ready.length) {
        frames.push({
          note: `Round ${round - 1} is over. next_ready becomes the new ready list, sorted so that smaller numbers go first: ready = [${[...ready].sort((first, second) => first - second).join(', ')}].`,
          arrays: arrays([...ready].sort((first, second) => first - second), [], Object.fromEntries(ready.map(course => [course, 'ok']))),
          vars: { round }
        });
      }
    }

    const possible = order.length === n;
    const left = T.range(n).filter(course => !done.has(course));
    frames.push({
      note: possible
        ? `No course is waiting, and order holds all ${n} courses. Print Yes, then ${order.join(' ')}.`
        : `ready is empty, but course${left.length === 1 ? '' : 's'} ${left.join(', ')} still ${left.length === 1 ? 'has' : 'have'} missing prerequisites (missing above 0). They sit in a cycle, or wait for a course in one, so they can never start. Print No.`,
      arrays: arrays([], [], Object.fromEntries(left.map(course => [course, 'bad']))),
      vars: { 'order size': order.length, n },
      done: true,
      result: possible ? 'Yes\n' + order.join(' ') : 'No'
    });
    return frames;
  }
});
