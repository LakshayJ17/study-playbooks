TRACE.register('bits', {
  inputs: [
    { id: 'a', label: 'First number a (0 to 1023)', value: '12' },
    { id: 'b', label: 'Second number b (0 to 1023)', value: '10' }
  ],
  run(inp, T) {
    const a = T.int(inp.a, 'a');
    const b = T.int(inp.b, 'b');
    T.check(a >= 0 && a <= 1023 && b >= 0 && b <= 1023, 'Use numbers from 0 to 1023 so they fit in 10 bits.');

    const w = Math.max(1, a.toString(2).length, b.toString(2).length);
    const bitsOf = v => v.toString(2).padStart(w, '0').split('').map(Number);
    const A = bitsOf(a), B = bitsOf(b);
    const worth = T.range(w).map(k => 2 ** (w - 1 - k));
    const AND = Array(w).fill('?'), OR = Array(w).fill('?'), XOR = Array(w).fill('?');
    const frames = [];

    const inputCls = (bits, col) => {
      const c = {};
      bits.forEach((v, k) => { if (v === 1) c[k] = 'win'; });
      if (col !== null) c[col] = 'cur';
      return c;
    };
    const resultCls = (bits, col, final) => {
      const c = {};
      bits.forEach((v, k) => { if (v === 1) c[k] = final ? 'ans' : 'ok'; });
      if (col !== null) c[col] = 'cur';
      return c;
    };
    const rows = (col, final) => [
      { label: 'worth', values: [...worth], cls: col === null ? {} : { [col]: 'cur' }, idx: false },
      { label: `a = ${a}`, values: [...A], cls: inputCls(A, col), idx: false },
      { label: `b = ${b}`, values: [...B], cls: inputCls(B, col), idx: false },
      { label: 'a AND b', values: [...AND], cls: resultCls(AND, col, final), idx: false },
      { label: 'a OR b', values: [...OR], cls: resultCls(OR, col, final), idx: false },
      { label: 'a XOR b', values: [...XOR], cls: resultCls(XOR, col, final), idx: false }
    ];

    // ---------- part 1: AND, OR, XOR one column at a time ----------
    frames.push({
      note: `<b>Part 1: the three operators.</b> a = ${a} is <b>${A.join('')}</b> in binary and b = ${b} is <b>${B.join('')}</b>. Each column is one switch; its worth is on the top row. We work column by column, starting from the right (worth 1).`,
      arrays: rows(null, false),
      vars: { a, b }
    });

    for (let col = w - 1; col >= 0; col--) {
      const p = A[col], q = B[col];
      AND[col] = p & q;
      OR[col] = p | q;
      XOR[col] = p ^ q;
      frames.push({
        note: `Column worth ${worth[col]}: a has <b>${p}</b>, b has <b>${q}</b>. AND needs both to be 1, so ${p & q}. OR needs at least one 1, so ${p | q}. XOR needs exactly one 1, so ${p ^ q}.`,
        arrays: rows(col, false),
        vars: { a, b, worth: worth[col] }
      });
    }

    frames.push({
      note: `Read each result row as a binary number. AND = ${AND.join('')} = <b>${a & b}</b>. OR = ${OR.join('')} = <b>${a | b}</b>. XOR = ${XOR.join('')} = <b>${a ^ b}</b>.`,
      arrays: rows(null, true),
      vars: { 'a & b': a & b, 'a | b': a | b, 'a ^ b': a ^ b }
    });

    // ---------- part 2: the template program on the input "2" / "a b" ----------
    const nums = [a, b];
    const out = [];
    let total_xor = 0;
    const outRow = () => ({ label: 'out (lines printed)', values: out.length ? [...out] : ['(none yet)'], idx: false });
    frames.push({
      note: `<b>Part 2: the template program</b> on the same two numbers (input <code>2</code>, then <code>${a} ${b}</code>). For each x it prints x, its binary form, the number of 1s (ones) and whether x is a power of two. total_xor (Java: totalXor) starts at 0.`,
      arrays: [{ label: 'nums', values: [...nums] }, outRow()],
      vars: { n: 2, total_xor }
    });

    nums.forEach((x, i) => {
      const binary = x.toString(2);
      let y = x, ones = 0;
      const yRows = (yv, show) => {
        const r = [{ label: 'worth', values: [...worth], idx: false },
                   { label: `y = ${yv}`, values: bitsOf(yv), cls: inputCls(bitsOf(yv), null), idx: false }];
        if (show) {
          r.push({ label: `y - 1 = ${yv - 1}`, values: bitsOf(yv - 1), cls: inputCls(bitsOf(yv - 1), null), idx: false });
          r.push({ label: `y & (y - 1) = ${yv & (yv - 1)}`, values: bitsOf(yv & (yv - 1)), cls: resultCls(bitsOf(yv & (yv - 1)), null, false), idx: false });
        }
        return r;
      };
      frames.push({
        note: `x = ${x}. binary = <b>${binary}</b>. To count its 1s, the code copies x into y (so x itself stays safe for printing) and sets ones = 0.${x === 0 ? ' y is already 0, so the loop does not run.' : ''}`,
        arrays: [{ label: 'nums', values: [...nums], cls: { [i]: 'cur' } }, ...yRows(y, false)],
        vars: { x, binary, y, ones, total_xor }
      });
      while (y > 0) {
        const before = y;
        y &= y - 1;
        ones++;
        frames.push({
          note: `y &amp;= y - 1: ${before} &amp; ${before - 1} = ${y}, so y is now ${y} and ones = ${ones}.${ones === 1 ? ' Subtracting 1 turned the lowest 1 of y into 0 (and the 0s to its right into 1s), so the AND switched off exactly that one 1.' : ''}${y === 0 ? ' y is 0, so the loop stops: x had ' + ones + ' ones.' : ''}`,
          arrays: [{ label: 'nums', values: [...nums], cls: { [i]: 'cur' } }, ...yRows(before, true)],
          vars: { x, binary, y, ones, total_xor }
        });
      }
      const power_of_two = x > 0 && (x & (x - 1)) === 0;
      const before = total_xor;
      total_xor ^= x;
      out.push(`${x} ${binary} ${ones} ${power_of_two ? 'YES' : 'NO'}`);
      frames.push({
        note: `power_of_two${i === 0 ? ' (Java: powerOfTwo)' : ''}: ${x === 0 ? 'x is 0, and 0 is not a power of two, so <b>NO</b>.' : `x &amp; (x - 1) = ${x} &amp; ${x - 1} = ${x & (x - 1)}${(x & (x - 1)) === 0 ? ', which is 0: only one switch is on, so <b>YES</b>.' : ', not 0: more than one switch is on, so <b>NO</b>.'}`} Then total_xor = ${before} ^ ${x} = ${total_xor}. The line printed is <b>${out[out.length - 1]}</b>.`,
        arrays: [{ label: 'nums', values: [...nums], cls: { [i]: 'ok' } }, outRow()],
        vars: { x, binary, ones, power_of_two: power_of_two ? 'True' : 'False', total_xor }
      });
    });

    out.push(`XOR ${total_xor}`);
    frames.push({
      note: `Last line: XOR ${total_xor}. Check: ${a} ^ ${b} = ${a ^ b}, the same as the XOR row in part 1. The program prints ${out.length} lines.`,
      arrays: [{ label: 'nums', values: [...nums], cls: { 0: 'dim', 1: 'dim' } }, outRow()],
      vars: { total_xor },
      done: true,
      result: out.join(', ')
    });
    return frames;
  }
});
