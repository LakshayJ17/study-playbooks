TRACE.register('platforms', {
  inputs: [
    { id: 'arr', label: 'arr (arrival times, HHMM)', value: '900 940 950 1100 1500 1800' },
    { id: 'dep', label: 'dep (departure times, HHMM)', value: '910 1200 1120 1130 1900 2000' }
  ],
  run(inp, T) {
    const arr0 = T.ints(inp.arr, 'Arrival times');
    const dep0 = T.ints(inp.dep, 'Departure times');
    T.check(arr0.length === dep0.length, 'Give one departure time for every arrival time.');
    T.check(arr0.length <= 10, 'Use 10 trains or fewer so the steps stay readable.');
    T.check(arr0.every((a, k) => a <= dep0[k]), 'Each train must leave at or after it arrives (same position in both lists).');

    const n = arr0.length;
    const arr = [...arr0].sort((x, y) => x - y);
    const dep = [...dep0].sort((x, y) => x - y);
    const frames = [];
    const fmt = t => `${Math.floor(t / 100)}:${String(t % 100).padStart(2, '0')}`;

    frames.push({
      note: 'Sort <code>arr</code> and <code>dep</code> separately. We only care about the order of events, not which train is which. <code>platforms</code> = trains at the station now, <code>best</code> = the highest so far.',
      arrays: [
        { label: 'arr (sorted arrivals)', values: [...arr] },
        { label: 'dep (sorted departures)', values: [...dep] }
      ],
      vars: { platforms: 0, best: 0 }
    });

    let i = 0, j = 0, platforms = 0, best = 0;
    const acls = {}, dcls = {};
    while (i < n) {
      let note;
      if (arr[i] <= dep[j]) {
        platforms++;
        acls[i] = 'ok';
        const newBest = platforms > best;
        best = Math.max(best, platforms);
        note = `arr[${i}] = ${arr[i]} &le; dep[${j}] = ${dep[j]}, so the next event is a train arriving at ${fmt(arr[i])}. platforms goes up to ${platforms}.${newBest ? ` New highest, so best = ${best}.` : ''} Then i = ${i + 1}.`;
        frames.push({
          note,
          arrays: [
            { label: 'arr (sorted arrivals)', values: [...arr], cls: Object.assign({}, acls, { [i]: 'cur' }), ptrs: { [i]: 'i' } },
            { label: 'dep (sorted departures)', values: [...dep], cls: Object.assign({}, dcls), ptrs: { [j]: 'j' } }
          ],
          vars: { platforms, best }
        });
        i++;
      } else {
        platforms--;
        dcls[j] = 'dim';
        note = `arr[${i}] = ${arr[i]} is not &le; dep[${j}] = ${dep[j]}, so the next event is a train leaving at ${fmt(dep[j])}. A platform frees up: platforms drops to ${platforms}. Then j = ${j + 1}.`;
        frames.push({
          note,
          arrays: [
            { label: 'arr (sorted arrivals)', values: [...arr], cls: Object.assign({}, acls), ptrs: { [i]: 'i' } },
            { label: 'dep (sorted departures)', values: [...dep], cls: Object.assign({}, dcls, { [j]: 'cur' }), ptrs: { [j]: 'j' } }
          ],
          vars: { platforms, best }
        });
        j++;
      }
    }

    frames.push({
      note: `i = ${n} = n, so every train has arrived and the loop stops. platforms never went above ${best}, so print best = <b>${best}</b>.`,
      done: true,
      result: String(best),
      vars: { platforms, best }
    });
    return frames;
  }
});
