TRACE.register('merge-intervals', {
  inputs: [
    { id: 'bookings', label: 'bookings (one "start end" per line)', value: '8 10\n1 3\n2 6\n15 18\n10 12\n4 5\n17 20', type: 'textarea', rows: 7 }
  ],
  run(inp, T) {
    const lines = T.lines(inp.bookings);
    T.check(lines.length >= 1, 'Type at least one booking, like 1 3.');
    T.check(lines.length <= 10, 'Use 10 bookings or fewer so the steps stay readable.');
    const given = lines.map((line, i) => {
      const booking = T.ints(line, `Booking ${i + 1}`);
      T.check(booking.length === 2, `Booking ${i + 1} should have exactly two numbers: start and end.`);
      T.check(booking[0] >= 0, `Booking ${i + 1}: times cannot be negative.`);
      T.check(booking[0] <= booking[1], `Booking ${i + 1}: the start (${booking[0]}) must not be after the end (${booking[1]}).`);
      return booking;
    });

    const n = given.length;
    const sorted = given.map(booking => [...booking]).sort((one, other) => one[0] - other[0] || one[1] - other[1]);
    const starts = sorted.map(booking => booking[0]);
    const ends = sorted.map(booking => booking[1]);
    const show = block => `${block[0]}–${block[1]}`;
    const frames = [];

    frames.push({
      note: `These are the ${n} hall bookings in the order they were written. Each booking is a pair: when it starts (top row) and when it ends (bottom row). We want to join bookings that overlap or touch into busy blocks. First we sort the pairs by start time, so each start keeps its own end.`,
      arrays: [
        { label: 'start', values: given.map(booking => booking[0]) },
        { label: 'end', values: given.map(booking => booking[1]) }
      ],
      vars: {}
    });
    frames.push({
      note: 'Now the bookings are in order of start time. We walk from left to right and build a list called merged of busy blocks, empty at first. Each booking is compared only with the last block in merged: it either joins that block or starts a new one.',
      arrays: [
        { label: 'start', values: [...starts] },
        { label: 'end', values: [...ends] }
      ],
      vars: { merged: '[]' }
    });

    const merged = [];
    const owner = [];          // owner[i] = which block booking i joined
    for (let i = 0; i < n; i++) {
      const start = starts[i], end = ends[i];
      let note;
      const last = merged.length ? merged[merged.length - 1] : null;
      if (last && start <= last[1]) {
        const old = last[1];
        last[1] = Math.max(last[1], end);
        const how = start === old ? `starts exactly when the last block [${last[0]}, ${old}] ends: ${start} &le; ${old}. Touching counts, so it joins.`
          : `starts at ${start}, and the last block [${last[0]}, ${old}] ends at ${old}. ${start} &le; ${old}, so they overlap and it joins.`;
        const grow = end > old ? ` The block's end becomes max(${old}, ${end}) = ${last[1]}: [${last[0]}, ${last[1]}].`
          : ` It ends at ${end}, inside the block, so the end stays max(${old}, ${end}) = ${old}.`;
        note = `Booking [${start}, ${end}] ${how}${grow}`;
      } else {
        merged.push([start, end]);
        note = last
          ? `Booking [${start}, ${end}] starts at ${start}, but the last block ends at ${last[1]}. ${start} &gt; ${last[1]}, so there is a gap: the hall is free between ${last[1]} and ${start}. Block [${last[0]}, ${last[1]}] is finished. Add [${start}, ${end}] to merged as a new block.`
          : `Booking [${start}, ${end}] is the first one and merged is empty, so it becomes the first block [${start}, ${end}].`;
      }
      owner[i] = merged.length - 1;
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = owner[j] === owner[i] ? 'ok' : 'dim';
      cls[i] = 'cur';
      const mc = {};
      for (let j = 0; j < merged.length; j++) mc[j] = j === merged.length - 1 ? 'win' : 'ok';
      frames.push({
        note,
        arrays: [
          { label: 'start', values: [...starts], cls },
          { label: 'end', values: [...ends], cls: Object.assign({}, cls) },
          { label: 'merged (blocks so far)', values: merged.map(show), cls: mc }
        ],
        vars: { start, end, 'last block': `[${merged[merged.length - 1][0]}, ${merged[merged.length - 1][1]}]` }
      });
    }

    const mc = {};
    for (let j = 0; j < merged.length; j++) mc[j] = 'ans';
    frames.push({
      note: `Every booking has been placed. The hall has ${merged.length} busy block${merged.length === 1 ? '' : 's'}: ${merged.map(block => `[${block[0]}, ${block[1]}]`).join(', ')}. We print one per line.`,
      arrays: [{ label: 'merged (busy blocks)', values: merged.map(show), cls: mc }],
      vars: { 'blocks in merged': merged.length },
      done: true,
      result: merged.map(block => `${block[0]} ${block[1]}`).join(' | ')
    });
    return frames;
  }
});
