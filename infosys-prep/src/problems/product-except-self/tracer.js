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
        note: `For each position i we want (product of everything before i) &times; (product of everything after i). Start with before[0] = 1, because nothing is before position 0.`,
        arrays: r,
        vars: { 'before[0]': 1 }
      });
    }
    for (let i = 1; i < n; i++) {
      before[i] = before[i - 1] * numbers[i - 1];
      const r = rows({ i, numbers: { [i - 1]: 'cmp' }, before: { [i - 1]: 'cmp', [i]: 'cur' } });
      r[1].values = before.map((v, pos) => (pos <= i ? v : ''));
      frames.push({
        note: `before[${i}] = before[${i - 1}] &times; numbers[${i - 1}] = ${before[i - 1]} &times; ${numbers[i - 1]} = <b>${before[i]}</b>. That is the product of all the numbers at positions 0 to ${i - 1}.`,
        arrays: r,
        vars: { i, [`before[${i}]`]: before[i] }
      });
    }

    {
      const r = rows({ after: { [n - 1]: 'ok' } });
      r[1].values = [...before];
      r[2].values = after.map((v, pos) => (pos === n - 1 ? v : ''));
      frames.push({
        note: `Now the same from the right end. after[${n - 1}] = 1, because nothing is after the last position.`,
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
        note: `after[${i}] = after[${i + 1}] &times; numbers[${i + 1}] = ${after[i + 1]} &times; ${numbers[i + 1]} = <b>${after[i]}</b>. That is the product of all the numbers at positions ${i + 1} to ${n - 1}.`,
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
        note: `answer[${i}] = before[${i}] &times; after[${i}] = ${before[i]} &times; ${after[i]} = <b>${answer[i]}</b>. That is every number except the ${numbers[i]} at position ${i} (grey).`,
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
