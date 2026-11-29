TRACE.register('odd-even-diff', {
  inputs: [
    { id: 'a', label: 'a (the numbers)', value: '1 2 3 4 5' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'a (the numbers)');
    T.check(a.length <= 14, 'Use 14 numbers or fewer so the steps stay readable.');
    const n = a.length;
    const frames = [];
    let even_sum = 0, odd_sum = 0;
    const cls = {};
    frames.push({
      note: `Positions start at 0. Even positions (0, 2, 4, ...) go into <code>even_sum</code> (Java: evenSum), odd positions (1, 3, 5, ...) into <code>odd_sum</code> (Java: oddSum). Both start at 0.`,
      arrays: [{ label: 'a (the numbers)', values: [...a] }],
      vars: { n, even_sum, odd_sum }
    });
    a.forEach((x, i) => {
      const even = i % 2 === 0;
      if (even) even_sum += x; else odd_sum += x;
      const show = Object.assign({}, cls, { [i]: 'cur' });
      frames.push({
        note: `i = ${i}: i % 2 = ${i % 2}, so position ${i} is ${even ? 'even' : 'odd'}. Add a[${i}] = ${x} to <code>${even ? 'even_sum' : 'odd_sum'}</code>.`,
        arrays: [{ label: 'a (the numbers)', values: [...a], cls: show, ptrs: { [i]: 'i' } }],
        vars: { i, 'a[i]': x, even_sum, odd_sum }
      });
      cls[i] = even ? 'win' : 'dim';
    });
    const ans = even_sum - odd_sum;
    frames.push({
      note: `The loop has passed position n - 1 = ${n - 1}. Print <code>even_sum - odd_sum</code> = ${even_sum} - ${odd_sum} = <b>${ans}</b>.`,
      arrays: [{ label: 'a (the numbers)', values: [...a], cls: Object.assign({}, cls) }],
      done: true,
      result: String(ans),
      vars: { even_sum, odd_sum, 'even_sum - odd_sum': ans }
    });
    return frames;
  }
});
