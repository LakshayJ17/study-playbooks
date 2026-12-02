TRACE.register('odd-even-diff', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '1 2 3 4 5' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.length <= 14, 'Use 14 numbers or fewer so the steps stay readable.');
    const n = numbers.length;
    const frames = [];
    let evenSum = 0, oddSum = 0;
    const cls = {};
    frames.push({
      note: `We want (total at even positions) &minus; (total at odd positions) for the row ${numbers.join(' ')}. Positions start at 0. Numbers at even positions (0, 2, 4, ...) go into <code>even_sum</code> (Java: evenSum), and numbers at odd positions (1, 3, 5, ...) into <code>odd_sum</code> (Java: oddSum). Both start at 0.`,
      arrays: [{ label: 'numbers', values: [...numbers] }],
      vars: { n, even_sum: evenSum, odd_sum: oddSum }
    });
    numbers.forEach((number, i) => {
      const even = i % 2 === 0;
      if (even) evenSum += number; else oddSum += number;
      const show = Object.assign({}, cls, { [i]: 'cur' });
      frames.push({
        note: `i = ${i}: the remainder i % 2 is ${i % 2}, so position ${i} is ${even ? 'even' : 'odd'}. Add the number there, ${number}, to <code>${even ? 'even_sum' : 'odd_sum'}</code>, which becomes ${even ? evenSum : oddSum}.`,
        arrays: [{ label: 'numbers', values: [...numbers], cls: show, ptrs: { [i]: 'i' } }],
        vars: { i, 'numbers[i]': number, even_sum: evenSum, odd_sum: oddSum }
      });
      cls[i] = even ? 'win' : 'dim';
    });
    const difference = evenSum - oddSum;
    frames.push({
      note: `The loop has passed the last position, n &minus; 1 = ${n - 1}. Print <code>even_sum - odd_sum</code> = ${evenSum} &minus; ${oddSum} = <b>${difference}</b>.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: Object.assign({}, cls) }],
      done: true,
      result: String(difference),
      vars: { even_sum: evenSum, odd_sum: oddSum, 'even_sum - odd_sum': difference }
    });
    return frames;
  }
});
