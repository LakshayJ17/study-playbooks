TRACE.register('math', {
  inputs: [
    { id: 'first', label: 'First number', value: '48' },
    { id: 'second', label: 'Second number', value: '18' }
  ],
  run(inp, T) {
    let first = T.int(inp.first, 'First number');
    let second = T.int(inp.second, 'Second number');
    T.check(first > 0 && second > 0, 'Use positive whole numbers (1 or more).');
    T.check(first <= 1e12 && second <= 1e12, 'Use numbers up to 10^12 (1000000000000).');

    const originalFirst = first, originalSecond = second;   // the gcd loop changes first and second
    const rows = [];
    const frames = [];
    const table = (cls) => ({
      title: 'Euclid steps',
      rowLabels: rows.map((_, r) => 'step ' + (r + 1)),
      colLabels: ['first', 'second', 'first % second'],
      cells: T.clone(rows),
      cls: cls || {}
    });
    const pair = () => ({ label: 'current pair (first, second)', values: [first, second], idx: false });

    frames.push({
      note: "Euclid's rule: gcd(first, second) = gcd(second, first % second). Any number that divides both first and second also divides the remainder first % second. So we keep replacing the pair (first, second) with (second, first % second) until the remainder is 0.",
      arrays: [pair()],
      vars: { first, second }
    });

    let gcdValue;
    while (true) {
      const remainder = first % second;
      const times = Math.floor(first / second);
      rows.push([first, second, remainder]);
      const row = rows.length - 1;
      if (remainder === 0) {
        gcdValue = second;
        frames.push({
          note: `${first} &divide; ${second} = ${times} remainder <b>0</b>. ${second} divides ${first} exactly, so the gcd is <b>${second}</b>.`,
          table: table({ [`${row},1`]: 'ans', [`${row},2`]: 'cur' }),
          arrays: [pair()],
          vars: { first, second, 'first % second': remainder }
        });
        break;
      }
      const swap = first < second ? ` Here first is smaller than second, so first % second is just ${first}: this step only swaps the two numbers.` : '';
      frames.push({
        note: `${first} &divide; ${second} = ${times} remainder ${remainder}. So gcd(${first}, ${second}) = gcd(${second}, ${remainder}).${swap}`,
        table: table({ [`${row},0`]: 'cur', [`${row},1`]: 'cur', [`${row},2`]: 'ok' }),
        arrays: [pair()],
        vars: { first, second, 'first % second': remainder }
      });
      first = second;
      second = remainder;
    }

    const lcm = (BigInt(originalFirst) / BigInt(gcdValue) * BigInt(originalSecond)).toString();
    frames.push({
      note: `gcd(${originalFirst}, ${originalSecond}) = <b>${gcdValue}</b>, found in ${rows.length} step${rows.length === 1 ? '' : 's'}. The code stores it as gcd_value (Java: gcdValue). Bonus: lcm = first / gcd_value &times; second = ${originalFirst} / ${gcdValue} &times; ${originalSecond} = ${lcm}, using the original numbers (the gcd function only changed its own copies). The template code prints these two numbers as its first two lines.`,
      table: table({ [`${rows.length - 1},1`]: 'ans' }),
      vars: { gcd_value: gcdValue, lcm },
      done: true,
      result: `gcd ${gcdValue}, lcm ${lcm}`
    });
    return frames;
  }
});
