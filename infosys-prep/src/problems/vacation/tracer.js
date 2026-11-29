TRACE.register('vacation', {
  inputs: [
    { id: 'n', label: 'n (number of days)', value: '10' },
    { id: 'k', label: 'k (cancellations allowed)', value: '2' },
    { id: 'days', label: 'days (obligation days)', value: '6 9 3 2 7' }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'n');
    const k = T.int(inp.k, 'k');
    const days = T.ints(inp.days, 'days');
    T.check(n >= 1 && n <= 30, 'Use n between 1 and 30 so every day fits on screen.');
    T.check(k >= 0, 'k cannot be negative.');
    T.check(days.every(d => d >= 1 && d <= n), `Every obligation day must be between 1 and ${n}.`);
    T.check(days.length <= 15, 'Use 15 obligation days or fewer.');

    const busy = [...new Set(days)].sort((a, b) => a - b);
    const dayVals = T.range(n + 2);              // 0 .. n+1, ends are walls
    const busySet = new Set(busy);
    function strip(extra) {
      const cls = { 0: 'dim', [n + 1]: 'dim' };
      busy.forEach(d => { cls[d] = 'bad'; });
      return Object.assign(cls, extra || {});
    }

    const frames = [];
    frames.push({
      note: `Here are days 1 to ${n}. Red days are busy: busy = the days sorted, each only once. Grey 0 and ${n + 1} are pretend walls we add at both ends, so free days at the edges are counted too.`,
      arrays: [{ label: 'day', values: dayVals, cls: strip(), idx: false }],
      vars: { busy: busy.join(', ') || 'none', k }
    });

    if (k >= busy.length) {
      const cls = { 0: 'dim', [n + 1]: 'dim' };
      for (let d = 1; d <= n; d++) cls[d] = 'ok';
      frames.push({
        note: `There are only len(busy) = ${busy.length} busy day${busy.length === 1 ? '' : 's'} and k = ${k}, so k &ge; len(busy). Cancel all of them: every day from 1 to ${n} is free.`,
        arrays: [{ label: 'day', values: dayVals, cls, idx: false }],
        vars: { best: n }
      });
      frames.push({ note: `The answer is ${n}.`, done: true, result: String(n), vars: { best: n } });
      return frames;
    }

    const fence = [0, ...busy, n + 1];
    frames.push({
      note: `Put the walls in one sorted list: fence = [${fence.join(', ')}]. If we cancel ${k} busy day${k === 1 ? '' : 's'} side by side, the free run goes from one wall to the wall ${k + 1} places later.`,
      arrays: [{ label: 'fence', values: [...fence] }],
      vars: { k, best: 0 }
    });

    let best = 0;
    let bestI = 0;
    for (let i = 0; i + k + 1 < fence.length; i++) {
      const left = fence[i], right = fence[i + k + 1];
      const free = right - left - 1;
      const fcls = { [i]: 'cmp', [i + k + 1]: 'cmp' };
      for (let j = i + 1; j < i + k + 1; j++) fcls[j] = 'cur';
      const scls = strip();
      scls[left] = left === 0 ? 'dim' : 'bad';
      for (let d = left + 1; d < right; d++) scls[d] = busySet.has(d) ? 'cur' : 'win';
      const cancelled = fence.slice(i + 1, i + k + 1);
      const better = free > best;
      if (better) { best = free; bestI = i; }
      frames.push({
        note: `i = ${i}: walls fence[${i}] = ${left} and fence[${i + k + 1}] = ${right}.` +
          (cancelled.length ? ` We cancel ${cancelled.join(' and ')} (amber).` : '') +
          ` free = ${right} &minus; ${left} &minus; 1 = <b>${free}</b> days strictly between them.` +
          (better ? ` That is the best so far: best = ${best}.` : ` Not better than best = ${best}.`),
        arrays: [
          { label: 'fence', values: [...fence], cls: fcls, ptrs: { [i]: 'i', [i + k + 1]: 'i+k+1' } },
          { label: 'day', values: dayVals, cls: scls, idx: false }
        ],
        vars: { i, free, best }
      });
    }

    const left = fence[bestI], right = fence[bestI + k + 1];
    const cls = strip();
    for (let d = left + 1; d < right; d++) cls[d] = 'ans';
    const ties = [];
    for (let i = bestI + 1; i + k + 1 < fence.length; i++) {
      if (fence[i + k + 1] - fence[i] - 1 === best) ties.push(`days ${fence[i] + 1} to ${fence[i + k + 1] - 1}`);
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
