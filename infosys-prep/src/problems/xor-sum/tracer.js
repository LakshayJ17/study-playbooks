TRACE.register('xor-sum', {
  inputs: [
    { id: 'limit', label: 'limit (the largest x allowed)', value: '7' },
    { id: 'numbers', label: 'numbers', value: '1 6 3' }
  ],
  run(inp, T) {
    const limit = T.int(inp.limit, 'limit');
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(limit >= 0 && limit <= 255, 'Keep limit between 0 and 255 so the bit table stays small.');
    T.check(numbers.length <= 8, 'Use 8 numbers or fewer so the steps stay readable.');
    T.check(numbers.every(number => number >= 0 && number <= 255), 'Use numbers from 0 to 255 so the bit table stays small.');

    const n = numbers.length;
    let width = 1;                                  // how many bit columns to show
    while ((1 << width) <= Math.max(limit, ...numbers)) width++;
    const columns = T.range(width).reverse();       // highest bit first, for display
    const colLabels = columns.map(bit => `bit ${bit} (${1 << bit})`);
    const bin = value => value.toString(2).padStart(width, '0');
    const ones = T.range(width).map(bit => numbers.filter(number => (number >> bit) & 1).length);
    const xorSum = x => T.range(width).reduce((sum, bit) => sum + (((x >> bit) & 1) ? (n - ones[bit]) : ones[bit]) * (1 << bit), 0);
    const frames = [];

    const bitRows = numbers.map(number => columns.map(bit => (number >> bit) & 1));
    frames.push({
      note: `The numbers are ${numbers.join(', ')} and limit = ${limit}. We want the x from 0 to ${limit} that makes XorSum(x), the sum of x ^ number over all the numbers, as large as possible. Write every number in binary. A sum of XORs can be split into separate bit columns, so we study one column at a time. The last row, ones[bit], counts the 1s in each column.`,
      table: {
        title: 'numbers in binary',
        rowLabels: numbers.map(String).concat(['ones[bit] (how many 1s)']),
        colLabels,
        cells: bitRows.concat([columns.map(bit => ones[bit])]),
        cls: Object.fromEntries(columns.map((_, c) => [`${n},${c}`, 'cmp']))
      },
      vars: { n, limit }
    });

    const gainZero = columns.map(bit => ones[bit] * (1 << bit));
    const gainOne = columns.map(bit => (n - ones[bit]) * (1 << bit));
    let ideal = 0;
    for (let bit = 0; bit < width; bit++) if (n - ones[bit] > ones[bit]) ideal |= 1 << bit;
    const gcls = {};
    columns.forEach((bit, c) => { gcls[((ideal >> bit) & 1) ? `1,${c}` : `0,${c}`] = 'ok'; });
    frames.push({
      note: 'For each column: if x has a 0 there, the ones[bit] numbers with a 1 light up, worth ones[bit] &times; 2<sup>bit</sup>. If x has a 1, the other n &minus; ones[bit] numbers light up instead. Green shows the better choice in each column; together the green choices make <b>ideal</b>, the best x if there were no limit.',
      table: {
        title: 'gain from each column',
        rowLabels: ['x has 0 here', 'x has 1 here'],
        colLabels,
        cells: [gainZero, gainOne],
        cls: gcls
      },
      vars: { ideal: `${bin(ideal)} = ${ideal}` }
    });

    const candidates = [{ x: limit, why: `x = limit = ${bin(limit)}` }];
    for (let bit = 0; bit < width; bit++) {         // same order as the code: bit 0 upwards
      if ((limit >> bit) & 1) {
        const high = (limit >> (bit + 1)) << (bit + 1);
        const low = ideal & ((1 << bit) - 1);
        candidates.push({ x: high | low, bit, why: `bit = ${bit}: high = limit's bits above bit ${bit}, with bit ${bit} set to 0 = ${bin(high)}; low = ideal's bits below bit ${bit} = ${bin(low)}; so x = high | low` });
      }
    }

    let best = -1, bestX = 0;
    for (const candidate of candidates) {
      const sum = xorSum(candidate.x);
      const before = best;
      if (sum > best) { best = sum; bestX = candidate.x; }
      frames.push({
        note: `Candidate: ${candidate.why}. That gives x = ${bin(candidate.x)} = ${candidate.x}, and xor_sum(${candidate.x}) = ${sum}. ${before < 0 ? `best = ${sum}.` : sum > before ? `New best: best = ${sum}.` : `Not better than best = ${before}.`}`,
        arrays: [{ label: 'x in binary', values: bin(candidate.x).split(''), cls: Object.fromEntries(bin(candidate.x).split('').map((ch, i) => [i, ch === '1' ? 'win' : 'dim'])) }],
        vars: Object.assign(candidate.bit != null ? { bit: candidate.bit } : {}, { x: candidate.x, 'xor_sum(x)': sum, best })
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
