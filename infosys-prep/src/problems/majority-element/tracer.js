TRACE.register('majority-element', {
  inputs: [
    { id: 'a', label: 'a (the numbers)', value: '3 1 3 2 3 3 1' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'a');
    T.check(a.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(a.every(v => v >= 0), 'Use numbers that are 0 or more (the code prints -1 for "no majority").');

    const n = a.length;
    const half = Math.floor(n / 2);
    const frames = [];
    const count = new Map();          // value -> how many times seen, in first-seen order like a Python dict

    function table(hl, cls) {
      const keys = [...count.keys()];
      if (!keys.length) return null;
      const c = {};
      if (hl != null) c['0,' + keys.indexOf(hl)] = cls || 'cur';
      return { title: 'count (value -> times seen)', rowLabels: ['count'], colLabels: keys.map(String), cells: [keys.map(k => count.get(k))], cls: c };
    }

    frames.push({
      note: `n = ${n}, so a majority must appear more than n // 2 = ${half} times, that is at least ${half + 1} times. Step 1: count every value.`,
      arrays: [{ label: 'a', values: [...a] }],
      vars: { n, 'n // 2': half }
    });

    a.forEach((x, i) => {
      count.set(x, (count.get(x) || 0) + 1);
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      frames.push({
        note: `x = ${x}: count[${x}] goes up to ${count.get(x)}.`,
        arrays: [{ label: 'a', values: [...a], cls, ptrs: { [i]: 'x' } }],
        table: table(x),
        vars: { x, 'count[x]': count.get(x) }
      });
    });

    for (const x of count.keys()) {
      const c = count.get(x);
      const hit = {};
      a.forEach((v, j) => { hit[j] = v === x ? (c > half ? 'ans' : 'cmp') : 'dim'; });
      if (c > half) {
        frames.push({
          note: `Step 2: check each value. count[${x}] = ${c}, and ${c} &gt; ${half}. ${x} fills more than half of the list, so print <b>${x}</b>. No other value can also be more than half.`,
          arrays: [{ label: 'a', values: [...a], cls: hit }],
          table: table(x, 'ok'),
          vars: { x, 'count[x]': c, 'n // 2': half },
          done: true,
          result: String(x)
        });
        return frames;
      }
      frames.push({
        note: `Step 2: check each value. count[${x}] = ${c}, which is not more than ${half}. ${x} is not the majority.`,
        arrays: [{ label: 'a', values: [...a], cls: hit }],
        table: table(x, 'bad'),
        vars: { x, 'count[x]': c, 'n // 2': half }
      });
    }

    frames.push({
      note: `No value appears more than ${half} times, so there is no majority element. Print -1.`,
      arrays: [{ label: 'a', values: [...a] }],
      table: table(null),
      vars: { 'n // 2': half },
      done: true,
      result: '-1'
    });
    return frames;
  }
});
