TRACE.register('median-stream', {
  inputs: [
    { id: 'a', label: 'the numbers, in the order they arrive', value: '5 10 1 3 8 2' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'The numbers');
    T.check(a.length <= 10, 'Use 10 numbers or fewer so the steps stay readable.');

    const low = [];    // the smaller half; we keep it sorted biggest first, so low[0] is its top
    const high = [];   // the bigger half; sorted smallest first, so high[0] is its top
    const out = [];
    const frames = [];
    const fmt = v => v.toFixed(1);
    function arrays(hlLow, hlHigh) {
      return [
        { label: 'low (smaller half, shown sorted: top = biggest, on the left)', values: [...low], idx: false, cls: hlLow || {} },
        { label: 'high (bigger half, shown sorted: top = smallest, on the left)', values: [...high], idx: false, cls: hlHigh || {} },
        { label: 'printed so far', values: [...out], idx: false }
      ];
    }
    const put = (arr, x, desc) => { arr.push(x); arr.sort((p, q) => (desc ? q - p : p - q)); return arr.indexOf(x); };

    frames.push({
      note: 'Two heaps share the numbers. <code>low</code> keeps the smaller half and shows its biggest number on top; <code>high</code> keeps the bigger half and shows its smallest on top. The two tops sit right at the middle.',
      arrays: arrays(),
      vars: { count: 0 }
    });

    a.forEach((x, t) => {
      let note;
      let hl = [{}, {}];
      if (!low.length || x <= low[0]) {
        const lowTop = low.length ? low[0] : null;
        const p = put(low, x, true);
        hl = [{ [p]: 'cur' }, {}];
        note = lowTop === null
          ? `x = ${x} is the first number. It goes into low.`
          : `x = ${x} is not bigger than the top of low (${lowTop}), so it belongs to the smaller half: push it into low.`;
      } else {
        const p = put(high, x, false);
        hl = [{}, { [p]: 'cur' }];
        note = `x = ${x} is bigger than the top of low (${low[0]}), so it belongs to the bigger half: push it into high.`;
      }
      frames.push({ note, arrays: arrays(hl[0], hl[1]), vars: { x, 'len(low)': low.length, 'len(high)': high.length } });

      let fix = '';
      if (low.length > high.length + 1) {
        const y = low.shift();
        const p = put(high, y, false);
        hl = [{}, { [p]: 'ok' }];
        fix = `low has ${low.length + 1} numbers and high only ${high.length - 1}, too many on the left: move low's top ${y} into high. `;
      } else if (high.length > low.length) {
        const y = high.shift();
        const p = put(low, y, true);
        hl = [{ [p]: 'ok' }, {}];
        fix = `high has more numbers than low: move high's top ${y} into low. `;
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
      out.push(fmt(median));
      const hlMid = [Object.assign({}, hl[0], { 0: 'ans' }), low.length === high.length ? Object.assign({}, hl[1], { 0: 'ans' }) : hl[1]];
      frames.push({ note: fix + why + ` Print ${fmt(median)}.`, arrays: arrays(hlMid[0], hlMid[1]), vars: { median: fmt(median) } });
    });

    frames.push({
      note: `Every number has arrived. The medians, one after each number: ${out.join(' ')}.`,
      arrays: arrays(),
      vars: { count: a.length },
      done: true,
      result: out.join(' ')
    });
    return frames;
  }
});
