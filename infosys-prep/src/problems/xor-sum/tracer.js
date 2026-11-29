TRACE.register('xor-sum', {
  inputs: [
    { id: 'k', label: 'k (largest x allowed)', value: '7' },
    { id: 'a', label: 'a (the numbers)', value: '1 6 3' }
  ],
  run(inp, T) {
    const k = T.int(inp.k, 'k');
    const a = T.ints(inp.a, 'a');
    T.check(k >= 0 && k <= 255, 'Keep k between 0 and 255 so the bit table stays small.');
    T.check(a.length <= 8, 'Use 8 numbers or fewer so the steps stay readable.');
    T.check(a.every(v => v >= 0 && v <= 255), 'Use numbers from 0 to 255 so the bit table stays small.');

    const n = a.length;
    let B = 1;
    while ((1 << B) <= Math.max(k, ...a)) B++;
    const bits = T.range(B).reverse();             // highest bit first, for display
    const colLabels = bits.map(b => `bit ${b} (${1 << b})`);
    const bin = v => v.toString(2).padStart(B, '0');
    const cnt = T.range(B).map(b => a.filter(v => (v >> b) & 1).length);
    const value = x => T.range(B).reduce((s, b) => s + (((x >> b) & 1) ? (n - cnt[b]) : cnt[b]) * (1 << b), 0);
    const frames = [];

    const bitRows = a.map(v => bits.map(b => (v >> b) & 1));
    frames.push({
      note: 'Write every number in binary. A sum of XORs can be split into separate bit columns, so we study one column at a time.',
      table: {
        title: 'numbers in binary',
        rowLabels: a.map(String).concat(['cnt[b] (how many 1s)']),
        colLabels,
        cells: bitRows.concat([bits.map(b => cnt[b])]),
        cls: Object.fromEntries(bits.map((_, c) => [`${n},${c}`, 'cmp']))
      },
      vars: { n, k }
    });

    const gain0 = bits.map(b => cnt[b] * (1 << b));
    const gain1 = bits.map(b => (n - cnt[b]) * (1 << b));
    let free = 0;
    for (let b = 0; b < B; b++) if (n - cnt[b] > cnt[b]) free |= 1 << b;
    const gcls = {};
    bits.forEach((b, c) => { gcls[((free >> b) & 1) ? `1,${c}` : `0,${c}`] = 'ok'; });
    frames.push({
      note: 'For each column b: if x has a 0 there, the cnt[b] numbers with a 1 light up, worth cnt[b] << b. If x has a 1, the other n - cnt[b] numbers light up, worth (n - cnt[b]) << b. Green shows the better choice per column; together the green choices make free.',
      table: {
        title: 'gain from each column',
        rowLabels: ['x bit = 0', 'x bit = 1'],
        colLabels,
        cells: [gain0, gain1],
        cls: gcls
      },
      vars: { free: `${bin(free)} = ${free}` }
    });

    const cands = [{ x: k, why: `x = k = ${bin(k)}` }];
    for (let b = 0; b < B; b++) {                  // same order as the code: bit 0 upwards
      if ((k >> b) & 1) {
        const high = (k >> (b + 1)) << (b + 1);
        const low = free & ((1 << b) - 1);
        cands.push({ x: high | low, b, why: `b = ${b}: high = k's bits above bit ${b} with bit ${b} set to 0 = ${bin(high)}, low = free's bits below bit ${b} = ${bin(low)}, so x = high | low` });
      }
    }

    let best = -1, bestX = 0;
    const seen = [];
    for (const c of cands) {
      const v = value(c.x);
      const prev = best;
      if (v > best) { best = v; bestX = c.x; }
      seen.push(`${c.x}`);
      frames.push({
        note: `Candidate: ${c.why}. That gives x = ${bin(c.x)} = ${c.x}, and value(${c.x}) = ${v}. ${prev < 0 ? `best = ${v}.` : v > prev ? `New best: best = ${v}.` : `Not better than best = ${prev}.`}`,
        arrays: [{ label: 'x bits', values: bin(c.x).split(''), cls: Object.fromEntries(bin(c.x).split('').map((ch, i) => [i, ch === '1' ? 'win' : 'dim'])) }],
        vars: Object.assign(c.b != null ? { b: c.b } : {}, { x: c.x, 'value(x)': v, best })
      });
    }

    frames.push({
      note: `Every allowed x is covered by one of these candidates. The best is x = ${bestX}, and the largest XorSum is best = ${best}. (The code prints only best, not x.)`,
      done: true,
      result: String(best),
      vars: { best }
    });
    return frames;
  }
});
