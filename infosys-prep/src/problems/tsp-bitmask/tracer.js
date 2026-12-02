TRACE.register('tsp-bitmask', {
  inputs: [
    { id: 'cost', label: 'cost (one row per city: cost[i][j] = travel from i to j)', value: '0 2 9 10\n2 0 6 4\n9 6 0 3\n10 4 3 0', type: 'textarea', rows: 5 }
  ],
  run(inp, T) {
    const rows = T.lines(inp.cost).map(line => T.ints(line, 'Each row'));
    const n = rows.length;
    T.check(n >= 1 && n <= 5, 'Use 1 to 5 cities so the table stays readable.');
    T.check(rows.every(row => row.length === n), `Each row needs ${n} numbers, one per city.`);
    T.check(rows.every(row => row.every(value => value >= 0)), 'Costs cannot be negative.');
    const cost = rows;

    const INF = Infinity;
    const full = (1 << n) - 1;
    const cheapest = T.range(1 << n).map(() => Array(n).fill(INF));
    cheapest[1][0] = 0;
    const masks = T.range(1 << n).filter(m => m & 1);           // only masks that contain city 0
    const bin = m => m.toString(2).padStart(n, '0');
    const cities = m => '{' + T.range(n).filter(c => m & (1 << c)).join(',') + '}';
    const show = v => (v === INF ? '∞' : v);
    const frames = [];

    function table(cls) {
      return {
        title: 'cheapest[mask][i] = cheapest cost to start at 0, visit exactly the cities in mask, and stand at city i',
        rowLabels: masks.map(m => bin(m) + ' ' + cities(m)),
        colLabels: T.range(n).map(i => 'at ' + i),
        cells: masks.map(m => cheapest[m].map(show)),
        cls: cls || {}
      };
    }
    const rowOf = m => masks.indexOf(m);

    frames.push({
      note: `There are ${n} cities. The trip starts at city 0, visits every city exactly once and comes back to city 0, and we want the cheapest such trip. A mask is a row of ${n} bits (binary digits), one per city, read from the right: bit c is 1 when city c is visited. Mask ${bin(1)} means only city 0. cheapest[${bin(1)}][0] = 0: we start at city 0 for free. Every other cell starts at ∞ (not reached).`,
      table: table({ [rowOf(1) + ',0']: 'ok' }),
      vars: { n, full: bin(full) }
    });

    for (const mask of masks) {
      if (mask === full) continue;
      const tries = [];
      const cls = {};
      for (let i = 0; i < n; i++) {
        const spent = cheapest[mask][i];
        if (spent === INF) continue;
        cls[rowOf(mask) + ',' + i] = 'cur';
        for (let j = 0; j < n; j++) {
          if (mask & (1 << j)) continue;
          const nextMask = mask | (1 << j);
          const total = spent + cost[i][j];
          if (total < cheapest[nextMask][j]) {
            tries.push(`standing at city ${i} (spent ${spent}), go on to city ${j}: ${spent} + ${cost[i][j]} = ${total}, cheaper than ${show(cheapest[nextMask][j])}, so cheapest[${bin(nextMask)}][${j}] = ${total}`);
            cheapest[nextMask][j] = total;
            cls[rowOf(nextMask) + ',' + j] = 'ok';
          } else {
            tries.push(`standing at city ${i}, going on to city ${j} costs ${total} in all, not cheaper than ${cheapest[nextMask][j]}`);
          }
        }
      }
      if (!tries.length) continue;
      frames.push({
        note: `Mask ${bin(mask)}: the cities ${cities(mask)} are visited. From each city we can stand at, try every unvisited city as the next stop. ${tries.join('. ')}.`,
        table: table(cls),
        vars: { mask: bin(mask) }
      });
    }

    const home = T.range(n).map(i => cheapest[full][i] + cost[i][0]);
    const best = Math.min(...home);
    const bestCity = home.indexOf(best);
    const fin = {};
    T.range(n).forEach(i => { if (cheapest[full][i] !== INF) fin[rowOf(full) + ',' + i] = i === bestCity ? 'ans' : 'cmp'; });
    frames.push({
      note: n === 1
        ? 'There is only city 0, so the trip costs 0.'
        : `Row ${bin(full)} has every city visited. Add the trip home to city 0: ` +
          T.range(n).filter(i => cheapest[full][i] !== INF).map(i => `standing at city ${i}: ${cheapest[full][i]} + cost[${i}][0] = ${home[i]}`).join('; ') +
          `. The cheapest is ${best}.`,
      table: table(fin),
      vars: { best },
      done: true,
      result: String(best)
    });
    return frames;
  }
});
