TRACE.register('divisible-chain', {
  inputs: [
    { id: 'n', label: 'n (largest value allowed)', value: '3' },
    { id: 'length', label: 'length (how many elements)', value: '2' }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'n');
    const length = T.int(inp.length, 'length');
    T.check(n >= 1 && n <= 8, 'Use n from 1 to 8 so the arrays fit on screen.');
    T.check(length >= 1 && length <= 5, 'Use a length from 1 to 5 so the steps stay readable.');
    const MOD = 10000;

    // ways[value] = arrays of the current length that END with value (position 0 is not a value)
    let ways = [0].concat(Array(n).fill(1));
    const frames = [];
    const plural = count => (count === 1 ? 'array ends' : 'arrays end');

    function waysRow(size, extra) {
      const cls = Object.assign({ 0: 'dim' }, extra || {});
      return { label: `ways (length ${size})`, values: [...ways], cls };
    }

    const start = { 0: 'dim' };
    for (let value = 1; value <= n; value++) start[value] = 'win';
    frames.push({
      note: `ways[value] counts the arrays of the current length that end with that value. Length 1: each value from 1 to ${n} is one array by itself, so ways[1] to ways[${n}] are all 1. Position 0 is not a value, so ways[0] stays 0.`,
      arrays: [{ label: 'ways (length 1)', values: [...ways], cls: start }],
      vars: { n, length }
    });

    for (let step = 1; step < length; step++) {
      const newWays = Array(n + 1).fill(0);
      frames.push({
        note: `step = ${step}: grow every array from length ${step} to length ${step + 1}. new_ways (Java: newWays) starts as all zeros. Each value will add its count into its multiples.`,
        arrays: [waysRow(step), { label: `new_ways (length ${step + 1})`, values: [...newWays], cls: { 0: 'dim' } }],
        vars: { step }
      });

      for (let value = 1; value <= n; value++) {
        if (ways[value] === 0) {
          frames.push({
            note: `value = ${value}: ways[${value}] is 0 (a multiple of 10000), so it would add nothing. Skip it.`,
            arrays: [waysRow(step, { [value]: 'dim' }), { label: `new_ways (length ${step + 1})`, values: [...newWays], cls: { 0: 'dim' } }],
            vars: { step, value, 'ways[value]': 0 }
          });
          continue;
        }
        const multiples = [];
        for (let multiple = value; multiple <= n; multiple += value) {
          newWays[multiple] = (newWays[multiple] + ways[value]) % MOD;
          multiples.push(multiple);
        }
        const hit = { 0: 'dim' };
        multiples.forEach(multiple => { hit[multiple] = 'ok'; });
        frames.push({
          note: `value = ${value}: ${ways[value]} ${plural(ways[value])} with ${value}. The next element must be a multiple of ${value} that is at most ${n}: ${multiples.join(', ')}. ` +
            `Add ways[${value}] = ${ways[value]} into new_ways at each of them (green).`,
          arrays: [
            Object.assign(waysRow(step, { [value]: 'cur' }), { ptrs: { [value]: 'value' } }),
            { label: `new_ways (length ${step + 1})`, values: [...newWays], cls: hit }
          ],
          vars: { step, value, 'ways[value]': ways[value], multiples: multiples.join(', ') }
        });
      }

      ways = newWays;
      frames.push({
        note: `Every value has added its count. Now ways = new_ways: these are the counts for arrays of length ${step + 1}.`,
        arrays: [waysRow(step + 1)],
        vars: { step }
      });
    }

    const total = ways.reduce((sum, count) => (sum + count) % MOD, 0);
    const fin = { 0: 'dim' };
    for (let value = 1; value <= n; value++) fin[value] = 'ans';
    frames.push({
      note: `Every array of length ${length} ends with some value, so add up ways[1] to ways[${n}]: total = ${ways.slice(1).join(' + ')} = <b>${total}</b> (mod 10000).`,
      arrays: [waysRow(length, fin)],
      vars: { total },
      done: true,
      result: String(total)
    });
    return frames;
  }
});
