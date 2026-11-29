TRACE.register('repeat-counts', {
  inputs: [
    { id: 'a', label: 'a (the numbers)', value: '1 2 2 3 3 3' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'Numbers');
    T.check(a.length <= 14, 'Use 14 numbers or fewer so the steps stay readable.');

    const frames = [];
    const count = new Map();

    function table(hlKey, kindCls) {
      const keys = [...count.keys()];
      const cls = {};
      if (kindCls) keys.forEach((k, j) => { cls['0,' + j] = count.get(k) > 1 ? 'win' : 'ok'; });
      if (hlKey != null) cls['0,' + keys.indexOf(hlKey)] = 'cur';
      return { title: 'count', rowLabels: ['count'], colLabels: keys.map(String), cells: [keys.map(k => count.get(k))], cls };
    }

    frames.push({
      note: 'Loop 1: for each number x in a, add 1 to count[x]. The map count starts empty.',
      arrays: [{ label: 'a (the numbers)', values: [...a] }],
      vars: { repeated: 0, once: 0 }
    });

    a.forEach((x, i) => {
      count.set(x, (count.get(x) || 0) + 1);
      const c = {};
      for (let k = 0; k < i; k++) c[k] = 'dim';
      c[i] = 'cur';
      frames.push({
        note: count.get(x) === 1 ? `x = ${x} is new, so count.get(${x}, 0) gives 0 and count[${x}] becomes 1.` : `x = ${x} is already in the map, so count[${x}] goes up to ${count.get(x)}.`,
        arrays: [{ label: 'a (the numbers)', values: [...a], cls: c, ptrs: { [i]: 'i' } }],
        table: table(x, false),
        vars: { x, 'count[x]': count.get(x) }
      });
    });

    let repeated = 0, once = 0;
    for (const [v, c] of count) {
      if (c > 1) repeated++; else once++;
      frames.push({
        note: c > 1
          ? `Loop 2: c = count[${v}] = ${c}, more than 1. Value ${v} is repeated: repeated = ${repeated}.`
          : `Loop 2: c = count[${v}] = 1. Value ${v} appears exactly once: once = ${once}.`,
        arrays: [{ label: 'a (the numbers)', values: [...a] }],
        table: table(v, true),
        vars: { c, repeated, once }
      });
    }

    frames.push({
      note: `Done. ${repeated} different value${repeated === 1 ? ' repeats' : 's repeat'} and ${once} value${once === 1 ? ' appears' : 's appear'} exactly once. Print "${repeated} ${once}".`,
      table: table(null, true),
      vars: { repeated, once },
      done: true,
      result: `${repeated} ${once}`
    });
    return frames;
  }
});
