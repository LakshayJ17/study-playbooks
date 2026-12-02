TRACE.register('platforms', {
  inputs: [
    { id: 'arrivals', label: 'arrivals (arrival times, HHMM)', value: '900 940 950 1100 1500 1800' },
    { id: 'departures', label: 'departures (departure times, HHMM)', value: '910 1200 1120 1130 1900 2000' }
  ],
  run(inp, T) {
    const arrivalsIn = T.ints(inp.arrivals, 'Arrival times');
    const departuresIn = T.ints(inp.departures, 'Departure times');
    T.check(arrivalsIn.length === departuresIn.length, 'Give one departure time for every arrival time.');
    T.check(arrivalsIn.length <= 10, 'Use 10 trains or fewer so the steps stay readable.');
    T.check(arrivalsIn.every((time, pos) => time <= departuresIn[pos]), 'Each train must leave at or after it arrives (same position in both lists).');

    const n = arrivalsIn.length;
    const arrivals = [...arrivalsIn].sort((first, second) => first - second);
    const departures = [...departuresIn].sort((first, second) => first - second);
    const frames = [];
    const clock = time => `${Math.floor(time / 100)}:${String(time % 100).padStart(2, '0')}`;
    const A = 'arrivals (sorted)', D = 'departures (sorted)';

    frames.push({
      note: 'First we sort <code>arrivals</code> and <code>departures</code> separately. We only need the order of the events, not which train is which. <code>platforms</code> = trains at the station now. <code>best</code> = the most we have needed so far.',
      arrays: [
        { label: A, values: [...arrivals] },
        { label: D, values: [...departures] }
      ],
      vars: { platforms: 0, best: 0 }
    });

    let i = 0, j = 0, platforms = 0, best = 0;
    const arrivedCls = {}, leftCls = {};
    while (i < n) {
      let note;
      if (arrivals[i] <= departures[j]) {
        platforms++;
        arrivedCls[i] = 'ok';
        const newBest = platforms > best;
        best = Math.max(best, platforms);
        note = `Next arrival ${arrivals[i]} &le; next departure ${departures[j]}, so the next event is a train <b>arriving</b> at ${clock(arrivals[i])}. platforms goes up to ${platforms}.${newBest ? ` That is a new highest, so best = ${best}.` : ''} Move i to the next arrival.`;
        frames.push({
          note,
          arrays: [
            { label: A, values: [...arrivals], cls: Object.assign({}, arrivedCls, { [i]: 'cur' }), ptrs: { [i]: 'i' } },
            { label: D, values: [...departures], cls: Object.assign({}, leftCls), ptrs: { [j]: 'j' } }
          ],
          vars: { platforms, best }
        });
        i++;
      } else {
        platforms--;
        leftCls[j] = 'dim';
        note = `Next arrival ${arrivals[i]} is later than next departure ${departures[j]}, so the next event is a train <b>leaving</b> at ${clock(departures[j])}. One platform becomes free: platforms drops to ${platforms}. Move j to the next departure.`;
        frames.push({
          note,
          arrays: [
            { label: A, values: [...arrivals], cls: Object.assign({}, arrivedCls), ptrs: { [i]: 'i' } },
            { label: D, values: [...departures], cls: Object.assign({}, leftCls, { [j]: 'cur' }), ptrs: { [j]: 'j' } }
          ],
          vars: { platforms, best }
        });
        j++;
      }
    }

    frames.push({
      note: `Every train has arrived, so the loop stops. After the last arrival the count can only go down. platforms never went above ${best}, so print best = <b>${best}</b>.`,
      done: true,
      result: String(best),
      vars: { platforms, best }
    });
    return frames;
  }
});
