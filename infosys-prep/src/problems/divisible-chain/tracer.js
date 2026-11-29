TRACE.register('divisible-chain', {
  inputs: [
    { id: 'n', label: 'n (largest value)', value: '3' },
    { id: 'k', label: 'k (array length)', value: '2' }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'n');
    const k = T.int(inp.k, 'k');
    T.check(n >= 1 && n <= 8, 'Use n from 1 to 8 so the arrays fit on screen.');
    T.check(k >= 1 && k <= 5, 'Use k from 1 to 5 so the steps stay readable.');
    const MOD = 10000;

    // ways[v] = arrays of the current length that END with v (index 0 is not a value)
    let ways = [0].concat(Array(n).fill(1));
    const frames = [];
    const plural = c => (c === 1 ? 'array ends' : 'arrays end');

    function waysRow(len, extra) {
      const cls = Object.assign({ 0: 'dim' }, extra || {});
      return { label: `ways (length ${len})`, values: [...ways], cls };
    }

    const start = { 0: 'dim' };
    for (let v = 1; v <= n; v++) start[v] = 'win';
    frames.push({
      note: `ways[v] counts the arrays of the current length that end with v. Length 1: each value from 1 to ${n} is one array by itself, so ways[1] to ways[${n}] are all 1. Index 0 is not a value, so ways[0] stays 0.`,
      arrays: [{ label: 'ways (length 1)', values: [...ways], cls: start }],
      vars: { n, k }
    });

    for (let step = 1; step < k; step++) {
      const newWays = Array(n + 1).fill(0);
      frames.push({
        note: `step = ${step}: grow every array from length ${step} to length ${step + 1}. new_ways (Java: newWays) starts as all zeros. Each v will push its count into its multiples.`,
        arrays: [waysRow(step), { label: `new_ways (length ${step + 1})`, values: [...newWays], cls: { 0: 'dim' } }],
        vars: { step }
      });

      for (let v = 1; v <= n; v++) {
        if (ways[v] === 0) {
          frames.push({
            note: `v = ${v}: ways[${v}] is 0 (a multiple of 10000), so it would add nothing. Skip it.`,
            arrays: [waysRow(step, { [v]: 'dim' }), { label: `new_ways (length ${step + 1})`, values: [...newWays], cls: { 0: 'dim' } }],
            vars: { step, v, 'ways[v]': 0 }
          });
          continue;
        }
        const ms = [];
        for (let m = v; m <= n; m += v) {
          newWays[m] = (newWays[m] + ways[v]) % MOD;
          ms.push(m);
        }
        const hit = { 0: 'dim' };
        const at = {};
        ms.forEach(m => { hit[m] = 'ok'; at[m] = 'm'; });
        frames.push({
          note: `v = ${v}: ${ways[v]} ${plural(ways[v])} with ${v}. The next element must be a multiple of ${v} that is at most ${n}: m = ${ms.join(', ')}. ` +
            `Add ways[${v}] = ${ways[v]} into new_ways[m] for each of them (green).`,
          arrays: [
            Object.assign(waysRow(step, { [v]: 'cur' }), { ptrs: { [v]: 'v' } }),
            { label: `new_ways (length ${step + 1})`, values: [...newWays], cls: hit, ptrs: at }
          ],
          vars: { step, v, 'ways[v]': ways[v], m: ms.join(', ') }
        });
      }

      ways = newWays;
      frames.push({
        note: `Every v has pushed its count. Now ways = new_ways: these are the counts for arrays of length ${step + 1}.`,
        arrays: [waysRow(step + 1)],
        vars: { step }
      });
    }

    const total = ways.reduce((s, x) => (s + x) % MOD, 0);
    const fin = { 0: 'dim' };
    for (let v = 1; v <= n; v++) fin[v] = 'ans';
    frames.push({
      note: `Every array of length ${k} ends with some value, so add up ways[1] to ways[${n}]: total = ${ways.slice(1).join(' + ')} = <b>${total}</b> (mod 10000).`,
      arrays: [waysRow(k, fin)],
      vars: { total },
      done: true,
      result: String(total)
    });
    return frames;
  }
});
