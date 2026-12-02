TRACE.register('vacation', {
  inputs: [
    { id: 'n', label: 'n (how many days)', value: '10' },
    { id: 'cancels', label: 'cancels (busy days you may cancel)', value: '2' },
    { id: 'days', label: 'days (the busy days)', value: '6 9 3 2 7' }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'n');
    const cancels = T.int(inp.cancels, 'cancels');
    const days = T.ints(inp.days, 'days');
    T.check(n >= 1 && n <= 30, 'Use n between 1 and 30 so every day fits on screen.');
    T.check(cancels >= 0, 'cancels cannot be negative.');
    T.check(days.every(day => day >= 1 && day <= n), `Every busy day must be between 1 and ${n}.`);
    T.check(days.length <= 15, 'Use 15 busy days or fewer.');

    const busy = [...new Set(days)].sort((one, other) => one - other);
    const dayVals = T.range(n + 2);              // 0 .. n+1, ends are walls
    const busySet = new Set(busy);
    function strip(extra) {
      const cls = { 0: 'dim', [n + 1]: 'dim' };
      busy.forEach(day => { cls[day] = 'bad'; });
      return Object.assign(cls, extra || {});
    }

    const frames = [];
    frames.push({
      note: `Here are days 1 to ${n}. We may cancel at most cancels = ${cancels} busy day${cancels === 1 ? '' : 's'}, and we want the longest run of free days in a row. Red days are busy: busy = the days sorted, each only once. Grey 0 and ${n + 1} are pretend walls we add at both ends, so free days at the edges are counted too.`,
      arrays: [{ label: 'day', values: dayVals, cls: strip(), idx: false }],
      vars: { busy: busy.join(', ') || 'none', cancels }
    });

    if (cancels >= busy.length) {
      const cls = { 0: 'dim', [n + 1]: 'dim' };
      for (let day = 1; day <= n; day++) cls[day] = 'ok';
      frames.push({
        note: `There are only len(busy) = ${busy.length} busy day${busy.length === 1 ? '' : 's'} and cancels = ${cancels}, so cancels &ge; len(busy). Cancel all of them: every day from 1 to ${n} is free.`,
        arrays: [{ label: 'day', values: dayVals, cls, idx: false }],
        vars: { best: n }
      });
      frames.push({ note: `The answer is ${n}.`, done: true, result: String(n), vars: { best: n } });
      return frames;
    }

    const walls = [0, ...busy, n + 1];
    frames.push({
      note: `Put the walls in one sorted list: walls = [${walls.join(', ')}]. If we cancel ${cancels} busy day${cancels === 1 ? '' : 's'} side by side, the free run goes from one wall to the wall ${cancels + 1} positions later.`,
      arrays: [{ label: 'walls', values: [...walls] }],
      vars: { cancels, best: 0 }
    });

    let best = 0;
    let bestI = 0;
    for (let i = 0; i + cancels + 1 < walls.length; i++) {
      const left = walls[i], right = walls[i + cancels + 1];
      const free = right - left - 1;
      const fcls = { [i]: 'cmp', [i + cancels + 1]: 'cmp' };
      for (let j = i + 1; j < i + cancels + 1; j++) fcls[j] = 'cur';
      const scls = strip();
      scls[left] = left === 0 ? 'dim' : 'bad';
      for (let day = left + 1; day < right; day++) scls[day] = busySet.has(day) ? 'cur' : 'win';
      const cancelled = walls.slice(i + 1, i + cancels + 1);
      const better = free > best;
      if (better) { best = free; bestI = i; }
      frames.push({
        note: `i = ${i}: the left wall is walls[${i}] = ${left}, and the right wall is walls[${i + cancels + 1}] = ${right}, ${cancels + 1} places later.` +
          (cancelled.length ? ` We cancel the busy day${cancelled.length === 1 ? '' : 's'} ${cancelled.join(' and ')} (amber) between them.` : '') +
          ` free = ${right} &minus; ${left} &minus; 1 = <b>${free}</b> days strictly between them.` +
          (better ? ` That is the best so far: best = ${best}.` : ` Not better than best = ${best}.`),
        arrays: [
          { label: 'walls', values: [...walls], cls: fcls, ptrs: { [i]: 'i', [i + cancels + 1]: 'next' } },
          { label: 'day', values: dayVals, cls: scls, idx: false }
        ],
        vars: { i, free, best }
      });
    }

    const left = walls[bestI], right = walls[bestI + cancels + 1];
    const cls = strip();
    for (let day = left + 1; day < right; day++) cls[day] = 'ans';
    const ties = [];
    for (let i = bestI + 1; i + cancels + 1 < walls.length; i++) {
      if (walls[i + cancels + 1] - walls[i] - 1 === best) ties.push(`days ${walls[i] + 1} to ${walls[i + cancels + 1] - 1}`);
    }
    frames.push({
      note: `The longest free run is from day ${left + 1} to day ${right - 1}: <b>${best}</b> days.` +
        (ties.length ? ` (${ties.join(' and ')} ${ties.length === 1 ? 'is' : 'are'} just as long; best keeps the first one it met, and the length is the same.)` : ''),
      arrays: [{ label: 'day', values: dayVals, cls, idx: false }],
      done: true,
      result: String(best),
      vars: { best }
    });
    return frames;
  }
});
