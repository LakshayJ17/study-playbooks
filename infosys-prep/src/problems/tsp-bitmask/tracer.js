TRACE.register('tsp-bitmask', {
  inputs: [
    { id: 'cost', label: 'cost (one row per city: cost[i][j] = travel from i to j)', value: '0 2 9 10\n2 0 6 4\n9 6 0 3\n10 4 3 0', type: 'textarea', rows: 5 }
  ],
  run(inp, T) {
    const rows = T.lines(inp.cost).map(l => T.ints(l, 'Each row'));
    const n = rows.length;
    T.check(n >= 1 && n <= 5, 'Use 1 to 5 cities so the table stays readable.');
    T.check(rows.every(r => r.length === n), `Each row needs ${n} numbers, one per city.`);
    T.check(rows.every(r => r.every(x => x >= 0)), 'Costs cannot be negative.');
    const cost = rows;

    const INF = Infinity;
    const full = (1 << n) - 1;
    const dp = T.range(1 << n).map(() => Array(n).fill(INF));
    dp[1][0] = 0;
    const masks = T.range(1 << n).filter(m => m & 1);           // only masks that contain city 0
    const bin = m => m.toString(2).padStart(n, '0');
    const cities = m => '{' + T.range(n).filter(c => m & (1 << c)).join(',') + '}';
    const show = v => (v === INF ? '∞' : v);
    const frames = [];

    function table(cls) {
      return {
        title: 'dp[mask][i] = cheapest start at 0, visiting exactly mask, standing at i',
        rowLabels: masks.map(m => bin(m) + ' ' + cities(m)),
        colLabels: T.range(n).map(i => 'i=' + i),
        cells: masks.map(m => dp[m].map(show)),
        cls: cls || {}
      };
    }
    const rowOf = m => masks.indexOf(m);

    frames.push({
      note: `A mask is a row of ${n} bits, one per city, read from the right: bit c is 1 when city c is visited. Mask ${bin(1)} means only city 0. dp[${bin(1)}][0] = 0: we start at city 0 for free. Every other cell starts at ∞ (not reached).`,
      table: table({ [rowOf(1) + ',0']: 'ok' }),
      vars: { n, full: bin(full) }
    });

    for (const mask of masks) {
      if (mask === full) continue;
      const tries = [];
      const cls = {};
      for (let i = 0; i < n; i++) {
        const cur = dp[mask][i];
        if (cur === INF) continue;
        cls[rowOf(mask) + ',' + i] = 'cur';
        for (let j = 0; j < n; j++) {
          if (mask & (1 << j)) continue;
          const nxt = mask | (1 << j);
          const cand = cur + cost[i][j];
          if (cand < dp[nxt][j]) {
            tries.push(`at ${i} (cost ${cur}) go to ${j}: ${cur} + ${cost[i][j]} = ${cand}, better than ${show(dp[nxt][j])}, so dp[${bin(nxt)}][${j}] = ${cand}`);
            dp[nxt][j] = cand;
            cls[rowOf(nxt) + ',' + j] = 'ok';
          } else {
            tries.push(`at ${i} go to ${j}: ${cand}, not better than ${dp[nxt][j]}`);
          }
        }
      }
      if (!tries.length) continue;
      frames.push({
        note: `mask ${bin(mask)} = cities ${cities(mask)} visited. From each city i we can stand at, try every unvisited city j: ${tries.join('; ')}.`,
        table: table(cls),
        vars: { mask: bin(mask) }
      });
    }

    const home = T.range(n).map(i => dp[full][i] + cost[i][0]);
    const best = Math.min(...home);
    const k = home.indexOf(best);
    const fin = {};
    T.range(n).forEach(i => { if (dp[full][i] !== INF) fin[rowOf(full) + ',' + i] = i === k ? 'ans' : 'cmp'; });
    frames.push({
      note: n === 1
        ? 'There is only city 0, so the trip costs 0.'
        : `Row ${bin(full)} has every city visited. Add the trip home to city 0: ` +
          T.range(n).filter(i => dp[full][i] !== INF).map(i => `at ${i}: ${dp[full][i]} + cost[${i}][0] = ${home[i]}`).join('; ') +
          `. The cheapest is ${best}.`,
      table: table(fin),
      vars: { best },
      done: true,
      result: String(best)
    });
    return frames;
  }
});
