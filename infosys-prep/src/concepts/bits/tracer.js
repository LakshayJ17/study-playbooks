TRACE.register('bits', {
  inputs: [
    { id: 'first', label: 'First number (0 to 1023)', value: '12' },
    { id: 'second', label: 'Second number (0 to 1023)', value: '10' }
  ],
  run(inp, T) {
    const first = T.int(inp.first, 'First number');
    const second = T.int(inp.second, 'Second number');
    T.check(first >= 0 && first <= 1023 && second >= 0 && second <= 1023, 'Use numbers from 0 to 1023 so they fit in 10 bits.');

    const width = Math.max(1, first.toString(2).length, second.toString(2).length);   // how many columns
    const bitsOf = value => value.toString(2).padStart(width, '0').split('').map(Number);
    const firstBits = bitsOf(first), secondBits = bitsOf(second);
    const worth = T.range(width).map(col => 2 ** (width - 1 - col));
    const AND = Array(width).fill('?'), OR = Array(width).fill('?'), XOR = Array(width).fill('?');
    const frames = [];

    const inputCls = (bits, col) => {
      const c = {};
      bits.forEach((bit, col) => { if (bit === 1) c[col] = 'win'; });
      if (col !== null) c[col] = 'cur';
      return c;
    };
    const resultCls = (bits, col, final) => {
      const c = {};
      bits.forEach((bit, col) => { if (bit === 1) c[col] = final ? 'ans' : 'ok'; });
      if (col !== null) c[col] = 'cur';
      return c;
    };
    const rows = (col, final) => [
      { label: 'worth', values: [...worth], cls: col === null ? {} : { [col]: 'cur' }, idx: false },
      { label: `first = ${first}`, values: [...firstBits], cls: inputCls(firstBits, col), idx: false },
      { label: `second = ${second}`, values: [...secondBits], cls: inputCls(secondBits, col), idx: false },
      { label: 'first AND second', values: [...AND], cls: resultCls(AND, col, final), idx: false },
      { label: 'first OR second', values: [...OR], cls: resultCls(OR, col, final), idx: false },
      { label: 'first XOR second', values: [...XOR], cls: resultCls(XOR, col, final), idx: false }
    ];

    // ---------- part 1: AND, OR, XOR one column at a time ----------
    frames.push({
      note: `<b>Part 1: the three operators.</b> first = ${first} is <b>${firstBits.join('')}</b> in binary, and second = ${second} is <b>${secondBits.join('')}</b>. Each column is one switch; its worth is on the top row. We work column by column, starting from the right (worth 1).`,
      arrays: rows(null, false),
      vars: { first, second }
    });

    for (let col = width - 1; col >= 0; col--) {
      const top = firstBits[col], bottom = secondBits[col];
      AND[col] = top & bottom;
      OR[col] = top | bottom;
      XOR[col] = top ^ bottom;
      frames.push({
        note: `Column worth ${worth[col]}: first has <b>${top}</b>, second has <b>${bottom}</b>. AND needs both to be 1, so ${top & bottom}. OR needs at least one 1, so ${top | bottom}. XOR needs exactly one 1, so ${top ^ bottom}.`,
        arrays: rows(col, false),
        vars: { first, second, worth: worth[col] }
      });
    }

    frames.push({
      note: `Read each result row as a binary number. AND = ${AND.join('')} = <b>${first & second}</b>. OR = ${OR.join('')} = <b>${first | second}</b>. XOR = ${XOR.join('')} = <b>${first ^ second}</b>.`,
      arrays: rows(null, true),
      vars: { 'first & second': first & second, 'first | second': first | second, 'first ^ second': first ^ second }
    });

    // ---------- part 2: the template program on the input "2" / "first second" ----------
    const nums = [first, second];
    const lines = [];
    let total_xor = 0;
    const linesRow = () => ({ label: 'lines printed', values: lines.length ? [...lines] : ['(none yet)'], idx: false });
    frames.push({
      note: `<b>Part 2: the template program</b> on the same two numbers (input <code>2</code>, then <code>${first} ${second}</code>). For each num it prints num, its binary form, the number of 1s (ones) and whether num is a power of two. total_xor (Java: totalXor) starts at 0.`,
      arrays: [{ label: 'nums', values: [...nums] }, linesRow()],
      vars: { n: 2, total_xor }
    });

    nums.forEach((num, i) => {
      const binary = num.toString(2);
      let remaining = num, ones = 0;
      const remainingRows = (value, show) => {
        const r = [{ label: 'worth', values: [...worth], idx: false },
                   { label: `remaining = ${value}`, values: bitsOf(value), cls: inputCls(bitsOf(value), null), idx: false }];
        if (show) {
          r.push({ label: `remaining - 1 = ${value - 1}`, values: bitsOf(value - 1), cls: inputCls(bitsOf(value - 1), null), idx: false });
          r.push({ label: `AND of the two = ${value & (value - 1)}`, values: bitsOf(value & (value - 1)), cls: resultCls(bitsOf(value & (value - 1)), null, false), idx: false });
        }
        return r;
      };
      frames.push({
        note: `num = ${num}. binary = <b>${binary}</b>. To count its 1s, the code copies num into remaining (so num itself stays safe for printing) and sets ones = 0.${num === 0 ? ' remaining is already 0, so the loop does not run.' : ''}`,
        arrays: [{ label: 'nums', values: [...nums], cls: { [i]: 'cur' } }, ...remainingRows(remaining, false)],
        vars: { num, binary, remaining, ones, total_xor }
      });
      while (remaining > 0) {
        const before = remaining;
        remaining &= remaining - 1;
        ones++;
        frames.push({
          note: `remaining &amp;= remaining - 1: ${before} &amp; ${before - 1} = ${remaining}, so remaining is now ${remaining} and ones = ${ones}.${ones === 1 ? ' Subtracting 1 turned the lowest 1 into 0 (and the 0s to its right into 1s), so the AND switched off exactly that one 1.' : ''}${remaining === 0 ? ' remaining is 0, so the loop stops: num had ' + ones + ' ones.' : ''}`,
          arrays: [{ label: 'nums', values: [...nums], cls: { [i]: 'cur' } }, ...remainingRows(before, true)],
          vars: { num, binary, remaining, ones, total_xor }
        });
      }
      const power_of_two = num > 0 && (num & (num - 1)) === 0;
      const before = total_xor;
      total_xor ^= num;
      lines.push(`${num} ${binary} ${ones} ${power_of_two ? 'YES' : 'NO'}`);
      frames.push({
        note: `power_of_two${i === 0 ? ' (Java: powerOfTwo)' : ''}: ${num === 0 ? 'num is 0, and 0 is not a power of two, so <b>NO</b>.' : `num &amp; (num - 1) = ${num} &amp; ${num - 1} = ${num & (num - 1)}${(num & (num - 1)) === 0 ? ', which is 0: only one switch is on, so <b>YES</b>.' : ', not 0: more than one switch is on, so <b>NO</b>.'}`} Then total_xor = ${before} ^ ${num} = ${total_xor}. The line printed is <b>${lines[lines.length - 1]}</b>.`,
        arrays: [{ label: 'nums', values: [...nums], cls: { [i]: 'ok' } }, linesRow()],
        vars: { num, binary, ones, power_of_two: power_of_two ? 'True' : 'False', total_xor }
      });
    });

    lines.push(`XOR ${total_xor}`);
    frames.push({
      note: `Last line: XOR ${total_xor}. Check: ${first} ^ ${second} = ${first ^ second}, the same as the XOR row in part 1. The program prints ${lines.length} lines.`,
      arrays: [{ label: 'nums', values: [...nums], cls: { 0: 'dim', 1: 'dim' } }, linesRow()],
      vars: { total_xor },
      done: true,
      result: lines.join(', ')
    });
    return frames;
  }
});
