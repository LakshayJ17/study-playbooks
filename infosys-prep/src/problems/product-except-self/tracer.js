TRACE.register('product-except-self', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '2 3 4 5' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.length >= 2, 'Type at least 2 numbers.');
    T.check(numbers.length <= 8, 'Use 8 numbers or fewer so the steps stay readable.');
    T.check(numbers.every(v => Math.abs(v) <= 30), 'Use numbers from -30 to 30, as in the limits.');

    const n = numbers.length;
    const frames = [];
    const before = new Array(n).fill(1);
    const after = new Array(n).fill(1);
    const answer = new Array(n).fill(null);
    const blank = list => list.map(v => (v === null ? '' : v));

    function rows(o) {
      return [
        { label: 'numbers', values: [...numbers], cls: o.numbers || {}, ptrs: o.i != null ? { [o.i]: 'i' } : {} },
        { label: 'before (product before i)', values: blank(new Array(n).fill(null)), cls: o.before || {} },
        { label: 'after (product after i)', values: blank(new Array(n).fill(null)), cls: o.after || {} },
        { label: 'answer', values: blank(answer), cls: o.answer || {} }
      ];
    }

    {
      const r = rows({ before: { 0: 'ok' } });
      r[1].values = before.map((v, pos) => (pos === 0 ? v : ''));
      frames.push({
        note: `There are ${n} numbers. For each position we want the product of all the other numbers, without dividing. The other numbers are the ones to the left of the position and the ones to its right. So we build before[i] (the product of the numbers to the left of position i) and after[i] (the product of the numbers to its right). Start with before[0] = 1: nothing is to the left of position 0, and multiplying by 1 changes nothing.`,
        arrays: r,
        vars: { 'before[0]': 1 }
      });
    }
    for (let i = 1; i < n; i++) {
      before[i] = before[i - 1] * numbers[i - 1];
      const r = rows({ i, numbers: { [i - 1]: 'cmp' }, before: { [i - 1]: 'cmp', [i]: 'cur' } });
      r[1].values = before.map((v, pos) => (pos <= i ? v : ''));
      frames.push({
        note: `before[${i}] = before[${i - 1}] &times; numbers[${i - 1}] = ${before[i - 1]} &times; ${numbers[i - 1]} = <b>${before[i]}</b>. The left side of position ${i} is the left side of position ${i - 1} plus the number ${numbers[i - 1]}, so one multiplication gives the product of positions 0 to ${i - 1}.`,
        arrays: r,
        vars: { i, [`before[${i}]`]: before[i] }
      });
    }

    {
      const r = rows({ after: { [n - 1]: 'ok' } });
      r[1].values = [...before];
      r[2].values = after.map((v, pos) => (pos === n - 1 ? v : ''));
      frames.push({
        note: `Now the same from the right end. after[${n - 1}] = 1, because nothing is to the right of the last position.`,
        arrays: r,
        vars: { [`after[${n - 1}]`]: 1 }
      });
    }
    for (let i = n - 2; i >= 0; i--) {
      after[i] = after[i + 1] * numbers[i + 1];
      const r = rows({ i, numbers: { [i + 1]: 'cmp' }, after: { [i + 1]: 'cmp', [i]: 'cur' } });
      r[1].values = [...before];
      r[2].values = after.map((v, pos) => (pos >= i ? v : ''));
      frames.push({
        note: `after[${i}] = after[${i + 1}] &times; numbers[${i + 1}] = ${after[i + 1]} &times; ${numbers[i + 1]} = <b>${after[i]}</b>. The right side of position ${i} is the right side of position ${i + 1} plus the number ${numbers[i + 1]}, so this is the product of positions ${i + 1} to ${n - 1}.`,
        arrays: r,
        vars: { i, [`after[${i}]`]: after[i] }
      });
    }

    for (let i = 0; i < n; i++) {
      answer[i] = before[i] * after[i];
      const others = {};
      for (let pos = 0; pos < n; pos++) others[pos] = pos === i ? 'dim' : 'win';
      const answerCls = {};
      for (let pos = 0; pos < i; pos++) answerCls[pos] = 'ok';
      answerCls[i] = 'cur';
      const r = rows({ i, numbers: others, before: { [i]: 'cur' }, after: { [i]: 'cur' }, answer: answerCls });
      r[1].values = [...before];
      r[2].values = [...after];
      frames.push({
        note: `answer[${i}] = before[${i}] &times; after[${i}] = ${before[i]} &times; ${after[i]} = <b>${answer[i]}</b>. The left part times the right part is every number except the ${numbers[i]} at position ${i} (grey).`,
        arrays: r,
        vars: { i, [`answer[${i}]`]: answer[i] }
      });
    }

    const result = answer.join(' ');
    const r = rows({ answer: Object.fromEntries(answer.map((_, pos) => [pos, 'ans'])) });
    r[1].values = [...before];
    r[2].values = [...after];
    frames.push({
      note: `Every position is done, with no division anywhere. Print answer: <b>${result}</b>.`,
      arrays: r,
      done: true,
      result
    });
    return frames;
  }
});
