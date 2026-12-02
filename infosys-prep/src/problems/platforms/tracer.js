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
      note: `There are ${n} trains. Each one needs a platform from the minute it arrives until the minute it leaves, and we want the most trains standing in the station at the same moment. First we sort the arrival times into one list and the departure times into another. We do not need to know which train is which: a counter only cares that <b>some</b> train arrives or leaves. <code>platforms</code> = trains in the station now; <code>best</code> = the most trains we have seen in at once.`,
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
        note = `The next arrival is ${arrivals[i]} and the next departure is ${departures[j]}. ${arrivals[i]} is not later than ${departures[j]}, so the next event is a train <b>arriving</b> at ${clock(arrivals[i])}${arrivals[i] === departures[j] ? ' (on a tie the arrival goes first, because the leaving train still holds its platform in that minute)' : ''}. platforms goes up to ${platforms}.${newBest ? ` That is the most so far, so best = ${best}.` : ''} Move i on to the next arrival.`;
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
        note = `The next arrival is ${arrivals[i]} and the next departure is ${departures[j]}. The departure is earlier, so the next event is a train <b>leaving</b> at ${clock(departures[j])}. Its platform becomes free: platforms drops to ${platforms}. Move j on to the next departure.`;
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
      note: `Every train has arrived, so the loop stops. Only departures are left, and they can only lower the count. The most trains in the station at once was ${best}, so the station needs best = <b>${best}</b> platform${best === 1 ? '' : 's'}.`,
      done: true,
      result: String(best),
      vars: { platforms, best }
    });
    return frames;
  }
});
