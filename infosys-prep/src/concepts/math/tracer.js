TRACE.register('math', {
  inputs: [
    { id: 'a', label: 'First number a', value: '48' },
    { id: 'b', label: 'Second number b', value: '18' }
  ],
  run(inp, T) {
    let a = T.int(inp.a, 'a');
    let b = T.int(inp.b, 'b');
    T.check(a > 0 && b > 0, 'Use positive whole numbers (1 or more).');
    T.check(a <= 1e12 && b <= 1e12, 'Use numbers up to 10^12 (1000000000000).');

    const a0 = a, b0 = b;
    const cells = [];
    const frames = [];
    const tbl = (cls) => ({
      title: 'Euclid steps',
      rowLabels: cells.map((_, k) => 'step ' + (k + 1)),
      colLabels: ['a', 'b', 'a % b'],
      cells: T.clone(cells),
      cls: cls || {}
    });
    const pair = () => ({ label: 'current pair (a, b)', values: [a, b], idx: false });

    frames.push({
      note: "Euclid's rule: gcd(a, b) = gcd(b, a % b). Any number that divides both a and b also divides the remainder a % b. So we keep replacing the pair (a, b) with (b, a % b) until the remainder is 0.",
      arrays: [pair()],
      vars: { a, b }
    });

    let g;
    while (true) {
      const r = a % b;
      const q = Math.floor(a / b);
      cells.push([a, b, r]);
      const row = cells.length - 1;
      if (r === 0) {
        g = b;
        frames.push({
          note: `${a} &divide; ${b} = ${q} remainder <b>0</b>. ${b} divides ${a} exactly, so the gcd is <b>${b}</b>.`,
          table: tbl({ [`${row},1`]: 'ans', [`${row},2`]: 'cur' }),
          arrays: [pair()],
          vars: { a, b, 'a % b': r }
        });
        break;
      }
      const swap = a < b ? ' Here a is smaller than b, so a % b is just a: so this step only swaps the two numbers.' : '';
      frames.push({
        note: `${a} &divide; ${b} = ${q} remainder ${r}. So gcd(${a}, ${b}) = gcd(${b}, ${r}).${swap}`,
        table: tbl({ [`${row},0`]: 'cur', [`${row},1`]: 'cur', [`${row},2`]: 'ok' }),
        arrays: [pair()],
        vars: { a, b, 'a % b': r }
      });
      a = b;
      b = r;
    }

    const lcm = (BigInt(a0) / BigInt(g) * BigInt(b0)).toString();
    frames.push({
      note: `gcd(${a0}, ${b0}) = <b>${g}</b>, found in ${cells.length} step${cells.length === 1 ? '' : 's'}. The code stores it as g. Bonus: lcm = a / g &times; b = ${a0} / ${g} &times; ${b0} = ${lcm}, using the original a and b (the gcd function only changed its own copies). The template code prints these two numbers as its first two lines.`,
      table: tbl({ [`${cells.length - 1},1`]: 'ans' }),
      vars: { g, lcm },
      done: true,
      result: `gcd ${g}, lcm ${lcm}`
    });
    return frames;
  }
});
