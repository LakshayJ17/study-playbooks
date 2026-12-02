TRACE.register('median-stream', {
  inputs: [
    { id: 'numbers', label: 'numbers (in the order they arrive)', value: '5 10 1 3 8 2' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'The numbers');
    T.check(numbers.length <= 10, 'Use 10 numbers or fewer so the steps stay readable.');

    const low = [];    // the smaller half; we keep it sorted biggest first, so low[0] is its top
    const high = [];   // the bigger half; sorted smallest first, so high[0] is its top
    const printed = [];   // the medians printed so far
    const frames = [];
    const fmt = v => v.toFixed(1);
    function arrays(hlLow, hlHigh) {
      return [
        { label: 'low (smaller half, shown sorted: top = biggest, on the left)', values: [...low], idx: false, cls: hlLow || {} },
        { label: 'high (bigger half, shown sorted: top = smallest, on the left)', values: [...high], idx: false, cls: hlHigh || {} },
        { label: 'medians printed so far', values: [...printed], idx: false }
      ];
    }
    const put = (half, number, biggestFirst) => { half.push(number); half.sort((p, q) => (biggestFirst ? q - p : p - q)); return half.indexOf(number); };

    frames.push({
      note: 'Two heaps share the numbers. <code>low</code> holds the smaller half and keeps its biggest number on top. <code>high</code> holds the bigger half and keeps its smallest number on top. The two tops sit right at the middle.',
      arrays: arrays(),
      vars: { count: 0 }
    });

    numbers.forEach((number, t) => {
      let note;
      let hl = [{}, {}];
      if (!low.length || number <= low[0]) {
        const lowTop = low.length ? low[0] : null;
        const p = put(low, number, true);
        hl = [{ [p]: 'cur' }, {}];
        note = lowTop === null
          ? `The first number is ${number}. It goes into low.`
          : `The new number ${number} is not bigger than the top of low (${lowTop}), so it belongs to the smaller half: push it into low.`;
      } else {
        const p = put(high, number, false);
        hl = [{}, { [p]: 'cur' }];
        note = `The new number ${number} is bigger than the top of low (${low[0]}), so it belongs to the bigger half: push it into high.`;
      }
      frames.push({ note, arrays: arrays(hl[0], hl[1]), vars: { number, 'numbers in low': low.length, 'numbers in high': high.length } });

      let fix = '';
      if (low.length > high.length + 1) {
        const moved = low.shift();
        const p = put(high, moved, false);
        hl = [{}, { [p]: 'ok' }];
        fix = `low has ${low.length + 1} numbers and high only ${high.length - 1}, too many on the left: move low's top ${moved} into high. `;
      } else if (high.length > low.length) {
        const moved = high.shift();
        const p = put(low, moved, true);
        hl = [{ [p]: 'ok' }, {}];
        fix = `high has more numbers than low: move high's top ${moved} into low. `;
      } else {
        hl = [{ 0: 'ans' }, high.length && low.length === high.length ? { 0: 'ans' } : {}];
        fix = 'The sizes are fine (low has the same count as high, or one more). ';
      }
      let median;
      let why;
      if (low.length > high.length) {
        median = low[0];
        why = `${t + 1} number${t === 0 ? '' : 's'} so far, an odd count: the median is the top of low, ${low[0]}.`;
      } else {
        median = (low[0] + high[0]) / 2;
        why = `${t + 1} numbers so far, an even count: the median is (${low[0]} + ${high[0]}) / 2 = ${fmt(median)}.`;
      }
      printed.push(fmt(median));
      const hlMid = [Object.assign({}, hl[0], { 0: 'ans' }), low.length === high.length ? Object.assign({}, hl[1], { 0: 'ans' }) : hl[1]];
      frames.push({ note: fix + why + ` Print ${fmt(median)}.`, arrays: arrays(hlMid[0], hlMid[1]), vars: { median: fmt(median) } });
    });

    frames.push({
      note: `Every number has arrived. The medians, one after each number: ${printed.join(' ')}.`,
      arrays: arrays(),
      vars: { count: numbers.length },
      done: true,
      result: printed.join(' ')
    });
    return frames;
  }
});
