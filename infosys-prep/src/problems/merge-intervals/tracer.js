TRACE.register('merge-intervals', {
  inputs: [
    { id: 'iv', label: 'intervals (one booking "s e" per line)', value: '8 10\n1 3\n2 6\n15 18\n10 12\n4 5\n17 20', type: 'textarea', rows: 7 }
  ],
  run(inp, T) {
    const lines = T.lines(inp.iv);
    T.check(lines.length >= 1, 'Type at least one booking, like 1 3.');
    T.check(lines.length <= 10, 'Use 10 bookings or fewer so the steps stay readable.');
    const given = lines.map((line, k) => {
      const v = T.ints(line, `Booking ${k + 1}`);
      T.check(v.length === 2, `Booking ${k + 1} should have exactly two numbers: start and end.`);
      T.check(v[0] >= 0, `Booking ${k + 1}: times cannot be negative.`);
      T.check(v[0] <= v[1], `Booking ${k + 1}: the start (${v[0]}) must not be after the end (${v[1]}).`);
      return v;
    });

    const n = given.length;
    const iv = given.map(x => [...x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const S = iv.map(x => x[0]);
    const E = iv.map(x => x[1]);
    const show = b => `${b[0]}–${b[1]}`;
    const frames = [];

    frames.push({
      note: 'These are the bookings in the order they were written: each one is a pair (s, e). First we sort the pairs by start time, so each start keeps its own end.',
      arrays: [
        { label: 's (start)', values: given.map(x => x[0]) },
        { label: 'e (end)', values: given.map(x => x[1]) }
      ],
      vars: {}
    });
    frames.push({
      note: 'Sorted by start time. Now we walk from left to right with a list merged of blocks, empty at first. Each booking either joins the last block in merged or starts a new one.',
      arrays: [
        { label: 's (start)', values: [...S] },
        { label: 'e (end)', values: [...E] }
      ],
      vars: { merged: '[]' }
    });

    const merged = [];
    const owner = [];          // owner[i] = which block booking i joined
    for (let i = 0; i < n; i++) {
      const s = S[i], e = E[i];
      let note;
      const last = merged.length ? merged[merged.length - 1] : null;
      if (last && s <= last[1]) {
        const old = last[1];
        last[1] = Math.max(last[1], e);
        const how = s === old ? `starts exactly when the last block [${last[0]}, ${old}] ends: s = ${s} &le; merged[-1][1] = ${old}. Touching counts, so it joins.`
          : `starts at s = ${s}, and the last block [${last[0]}, ${old}] ends at merged[-1][1] = ${old}. ${s} &le; ${old}, so they overlap and it joins.`;
        const grow = e > old ? ` The block's end becomes max(${old}, ${e}) = ${last[1]}: [${last[0]}, ${last[1]}].`
          : ` It ends at e = ${e}, inside the block, so the end stays max(${old}, ${e}) = ${old}.`;
        note = `Booking [${s}, ${e}] ${how}${grow}`;
      } else {
        merged.push([s, e]);
        note = last
          ? `Booking [${s}, ${e}] starts at s = ${s}, but the last block ends at merged[-1][1] = ${last[1]}. ${s} &gt; ${last[1]}, so there is a gap: the hall is free between ${last[1]} and ${s}. Block [${last[0]}, ${last[1]}] is finished. Add [${s}, ${e}] to merged as a new block.`
          : `Booking [${s}, ${e}] is the first one and merged is empty, so it becomes the first block [${s}, ${e}].`;
      }
      owner[i] = merged.length - 1;
      const c = {};
      for (let k = 0; k < i; k++) c[k] = owner[k] === owner[i] ? 'ok' : 'dim';
      c[i] = 'cur';
      const mc = {};
      for (let b = 0; b < merged.length; b++) mc[b] = b === merged.length - 1 ? 'win' : 'ok';
      frames.push({
        note,
        arrays: [
          { label: 's (start)', values: [...S], cls: c },
          { label: 'e (end)', values: [...E], cls: Object.assign({}, c) },
          { label: 'merged (blocks so far)', values: merged.map(show), cls: mc }
        ],
        vars: { s, e, 'merged[-1]': `[${merged[merged.length - 1][0]}, ${merged[merged.length - 1][1]}]` }
      });
    }

    const mc = {};
    for (let b = 0; b < merged.length; b++) mc[b] = 'ans';
    frames.push({
      note: `Every booking has been placed. The hall has ${merged.length} busy block${merged.length === 1 ? '' : 's'}: ${merged.map(b => `[${b[0]}, ${b[1]}]`).join(', ')}. We print one per line.`,
      arrays: [{ label: 'merged (busy blocks)', values: merged.map(show), cls: mc }],
      vars: { 'blocks in merged': merged.length },
      done: true,
      result: merged.map(b => `${b[0]} ${b[1]}`).join(' | ')
    });
    return frames;
  }
});
