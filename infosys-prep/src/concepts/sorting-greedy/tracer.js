TRACE.register('sorting-greedy', {
  inputs: [
    { id: 'starts', label: 'start of each meeting', value: '1 3 0 5 8 5' },
    { id: 'ends', label: 'end of each meeting', value: '2 4 6 7 9 9' }
  ],
  run(inp, T) {
    const starts = T.ints(inp.starts, 'Start times');
    const ends = T.ints(inp.ends, 'End times');
    T.check(starts.length === ends.length, 'Give one end time for every start time (the two lists need the same length).');
    T.check(starts.length <= 8, 'Use 8 meetings or fewer so the timeline stays readable.');
    for (let i = 0; i < starts.length; i++) {
      T.check(starts[i] < ends[i], `Meeting ${i + 1} must end after it starts.`);
      T.check(starts[i] >= 0 && ends[i] <= 20, 'Keep times between 0 and 20 so the timeline fits on screen.');
    }

    const n = starts.length;
    // sort by end time, ties by start time
    const order = T.range(n).sort((one, other) => (ends[one] - ends[other]) || (starts[one] - starts[other]));
    const sortedStart = order.map(i => starts[i]);
    const sortedEnd = order.map(i => ends[i]);
    const lastTime = Math.max(...sortedEnd);
    const timeLabels = T.range(lastTime).map(time => `${time}`);
    const status = Array(n).fill('');   // '', 'ok' (taken), 'bad' (skipped)

    const timeline = (current) => {
      const cells = [];
      const cls = {};
      for (let row = 0; row < n; row++) {
        const line = [];
        for (let time = 0; time < lastTime; time++) {
          const busy = time >= sortedStart[row] && time < sortedEnd[row];
          line.push(busy ? '■' : '');
          if (busy) {
            if (row === current) cls[`${row},${time}`] = 'cur';
            else if (status[row] === 'ok') cls[`${row},${time}`] = 'ok';
            else if (status[row] === 'bad') cls[`${row},${time}`] = 'dim';
            else cls[`${row},${time}`] = 'win';
          }
        }
        cells.push(line);
      }
      return {
        title: 'meetings, sorted by end time (each row is one meeting)',
        rowLabels: sortedStart.map((start, row) => `(${start},${sortedEnd[row]})`),
        colLabels: timeLabels,
        cells,
        cls
      };
    };
    const lists = (current) => {
      const cls = {};
      status.forEach((state, p) => { if (state) cls[p] = state === 'ok' ? 'ok' : 'dim'; });
      if (current !== undefined) cls[current] = 'cur';
      return [
        { label: 'start', values: [...sortedStart], cls: Object.assign({}, cls), ptrs: current !== undefined ? { [current]: 'i' } : {} },
        { label: 'end', values: [...sortedEnd], cls: Object.assign({}, cls) }
      ];
    };

    const frames = [];
    frames.push({
      note: `First we sort the meetings by end time, earliest first: ${sortedStart.map((start, p) => `(${start},${sortedEnd[p]})`).join(' ')}. The meeting that ends soonest leaves the most room for the others.`,
      arrays: lists(),
      table: timeline(-1),
      vars: { last_end: '−∞', count: 0 }
    });

    let lastEnd = null, count = 0;      // null stands for −∞: nothing taken yet
    for (let i = 0; i < n; i++) {
      const fits = lastEnd === null || sortedStart[i] >= lastEnd;
      frames.push({
        note: lastEnd === null
          ? `Meeting (${sortedStart[i]},${sortedEnd[i]}) ends first of all. Nothing is taken yet (last_end = −∞), so it fits.`
          : `Meeting (${sortedStart[i]},${sortedEnd[i]}) has start = ${sortedStart[i]}. The last meeting we took ends at last_end = ${lastEnd}. ` +
            (fits ? `${sortedStart[i]} ≥ ${lastEnd}, so it fits.` : `${sortedStart[i]} < ${lastEnd}, so it would overlap.`),
        arrays: lists(i),
        table: timeline(i),
        vars: { start: sortedStart[i], end: sortedEnd[i], last_end: lastEnd === null ? '−∞' : lastEnd, count }
      });
      if (fits) {
        status[i] = 'ok';
        count++;
        lastEnd = sortedEnd[i];
        frames.push({
          note: `Take it. count = ${count}, and last_end = ${lastEnd}: the room is now busy until ${lastEnd}.`,
          arrays: lists(),
          table: timeline(-1),
          vars: { last_end: lastEnd, count }
        });
      } else {
        status[i] = 'bad';
        frames.push({
          note: `Skip it. Taking it would clash with a meeting we already chose, and that one ends earlier, so it was the better pick.`,
          arrays: lists(),
          table: timeline(-1),
          vars: { last_end: lastEnd, count }
        });
      }
    }

    frames.push({
      note: `We went through every meeting once. count = ${count} is the maximum number of non-overlapping meetings.`,
      arrays: lists(),
      table: timeline(-1),
      vars: { count },
      done: true,
      result: String(count)
    });
    return frames;
  }
});
