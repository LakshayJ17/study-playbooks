TRACE.register('subset-xor', {
  inputs: [
    { id: 'a', label: 'a (the numbers, an even count)', value: '1 2 4 7' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'a');
    T.check(a.length % 2 === 0, 'This problem needs an even count of numbers.');
    T.check(a.length <= 8, 'Use 8 numbers or fewer so the steps stay readable.');
    T.check(a.every(v => v >= 1 && v <= 15), 'Use numbers from 1 to 15 so the table fits on screen.');

    const n = a.length;
    const budget = Math.floor(n / 2);
    let M = 1, bits = 0;
    while (M <= Math.max(...a)) { M *= 2; bits++; }
    const INF = n + 1;
    const show = row => row.map(c => (c >= INF ? '–' : c));
    const colLabels = T.range(M).map(x => `x=${x}`);
    let mc = Array(M).fill(INF);
    mc[0] = 0;
    const rows = [show(mc)];
    const rowLabels = ['start'];
    const frames = [];

    frames.push({
      note: `The largest number is ${Math.max(...a)}, so M = ${M} (bits = ${bits}) and XOR values can only be 0 to ${M - 1}. budget = ${n} // 2 = ${budget}` +
        (budget >= bits ? `. (Here budget &ge; bits, so the code would take the shortcut; the DP below gives the same answer.)` : `, which is less than bits = ${bits}, so the code runs this DP.`) +
        ` min_count[x] is the fewest numbers that XOR to x. At the start only x = 0 is possible (choose nothing).`,
      table: { title: 'min_count', rowLabels: [...rowLabels], colLabels, cells: T.clone(rows), cls: { '0,0': 'ok' } },
      vars: { n, budget, M, bits }
    });

    for (let i = 0; i < n; i++) {
      const v = a[i];
      const next = T.range(M).map(x => Math.min(mc[x], mc[x ^ v] + 1));
      const cls = {};
      const changed = [];
      for (let x = 0; x < M; x++) if (next[x] < mc[x]) { cls[`${i + 1},${x}`] = 'cur'; changed.push(`${x} (from ${x ^ v} ^ ${v})`); }
      mc = next;
      rows.push(show(mc));
      rowLabels.push(`after ${v}`);
      frames.push({
        note: `v = ${v}. Each x may skip it, or take it on top of x ^ ${v}: new min_count[x] = min(min_count[x], min_count[x ^ ${v}] + 1). ` +
          (changed.length ? `New or cheaper values (amber): ${changed.join(', ')}.` : 'Nothing gets cheaper.'),
        table: { title: 'min_count', rowLabels: [...rowLabels], colLabels, cells: T.clone(rows), cls },
        vars: { v, budget }
      });
    }

    let answer = 0;
    for (let x = M - 1; x >= 1; x--) if (mc[x] <= budget) { answer = x; break; }
    const cls = {};
    const last = rows.length - 1;
    for (let x = 1; x < M; x++) cls[`${last},${x}`] = mc[x] <= budget ? (x === answer ? 'ans' : 'ok') : 'bad';
    frames.push({
      note: `budget = ${budget} numbers. Values in green have min_count[x] &le; budget, red ones need too many. Scan x from ${M - 1} down to 1: the first green value is answer = ${answer}.`,
      done: true,
      result: String(answer),
      table: { title: 'min_count', rowLabels: [...rowLabels], colLabels, cells: T.clone(rows), cls },
      vars: { budget, answer }
    });
    return frames;
  }
});
