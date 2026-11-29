TRACE.register('sorting-greedy', {
  inputs: [
    { id: 'starts', label: 'start of each meeting', value: '1 3 0 5 8 5' },
    { id: 'ends', label: 'end of each meeting', value: '2 4 6 7 9 9' }
  ],
  run(inp, T) {
    const s = T.ints(inp.starts, 'Start times');
    const e = T.ints(inp.ends, 'End times');
    T.check(s.length === e.length, 'Give one end time for every start time (the two lists need the same length).');
    T.check(s.length <= 8, 'Use 8 meetings or fewer so the timeline stays readable.');
    for (let i = 0; i < s.length; i++) {
      T.check(s[i] < e[i], `Meeting ${i + 1} must end after it starts.`);
      T.check(s[i] >= 0 && e[i] <= 20, 'Keep times between 0 and 20 so the timeline fits on screen.');
    }

    const n = s.length;
    const order = T.range(n).sort((a, b) => (e[a] - e[b]) || (s[a] - s[b]));
    const S = order.map(i => s[i]);
    const E = order.map(i => e[i]);
    const maxT = Math.max(...E);
    const cols = T.range(maxT).map(t => `${t}`);
    const status = Array(n).fill('');   // '', 'ok', 'bad'

    const timeline = (cur) => {
      const cells = [];
      const cls = {};
      for (let r = 0; r < n; r++) {
        const row = [];
        for (let t = 0; t < maxT; t++) {
          const busy = t >= S[r] && t < E[r];
          row.push(busy ? '■' : '');
          if (busy) {
            if (r === cur) cls[`${r},${t}`] = 'cur';
            else if (status[r] === 'ok') cls[`${r},${t}`] = 'ok';
            else if (status[r] === 'bad') cls[`${r},${t}`] = 'dim';
            else cls[`${r},${t}`] = 'win';
          }
        }
        cells.push(row);
      }
      return {
        title: 'meetings, sorted by end time (each row is one meeting)',
        rowLabels: S.map((x, r) => `(${x},${E[r]})`),
        colLabels: cols,
        cells,
        cls
      };
    };
    const lists = (cur) => {
      const cls = {};
      status.forEach((st, k) => { if (st) cls[k] = st === 'ok' ? 'ok' : 'dim'; });
      if (cur !== undefined) cls[cur] = 'cur';
      return [
        { label: 'start', values: [...S], cls: Object.assign({}, cls), ptrs: cur !== undefined ? { [cur]: 'i' } : {} },
        { label: 'end', values: [...E], cls: Object.assign({}, cls) }
      ];
    };

    const frames = [];
    frames.push({
      note: 'First we sort the meetings by end time, earliest first. The meeting that ends soonest leaves the most room for the others.',
      arrays: lists(),
      table: timeline(-1),
      vars: { last_end: '−∞', count: 0 }
    });

    let lastEnd = null, taken = 0;
    for (let i = 0; i < n; i++) {
      const fits = lastEnd === null || S[i] >= lastEnd;
      frames.push({
        note: lastEnd === null
          ? `Meeting (${S[i]},${E[i]}) ends first of all. Nothing is taken yet (last_end = −∞), so it fits.`
          : `Meeting (${S[i]},${E[i]}) has start = ${S[i]}. The last meeting we took ends at last_end = ${lastEnd}. ` +
            (fits ? `${S[i]} ≥ ${lastEnd}, so it fits.` : `${S[i]} < ${lastEnd}, so it would overlap.`),
        arrays: lists(i),
        table: timeline(i),
        vars: { start: S[i], end: E[i], last_end: lastEnd === null ? '−∞' : lastEnd, count: taken }
      });
      if (fits) {
        status[i] = 'ok';
        taken++;
        lastEnd = E[i];
        frames.push({
          note: `Take it. count = ${taken}, and last_end = ${lastEnd}: the room is now busy until ${lastEnd}.`,
          arrays: lists(),
          table: timeline(-1),
          vars: { last_end: lastEnd, count: taken }
        });
      } else {
        status[i] = 'bad';
        frames.push({
          note: `Skip it. Taking it would clash with a meeting we already chose, and that one ends earlier, so it was the better pick.`,
          arrays: lists(),
          table: timeline(-1),
          vars: { last_end: lastEnd, count: taken }
        });
      }
    }

    frames.push({
      note: `We went through every meeting once. count = ${taken} is the maximum number of non-overlapping meetings.`,
      arrays: lists(),
      table: timeline(-1),
      vars: { count: taken },
      done: true,
      result: String(taken)
    });
    return frames;
  }
});
