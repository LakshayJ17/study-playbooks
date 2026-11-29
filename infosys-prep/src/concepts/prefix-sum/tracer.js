TRACE.register('prefix-sum', {
  inputs: [
    { id: 'nums', label: 'a (the numbers)', value: '3 1 4 1 5 9' },
    { id: 'l', label: 'Range start l (0-based)', value: '2' },
    { id: 'r', label: 'Range end r (included)', value: '4' }
  ],
  run(inp, T) {
    const a = T.ints(inp.nums, 'Numbers');
    const l = T.int(inp.l, 'Range start l');
    const r = T.int(inp.r, 'Range end r');
    T.check(a.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(l >= 0 && r < a.length && l <= r, `Pick 0 ≤ l ≤ r ≤ ${a.length - 1}.`);

    const n = a.length;
    const frames = [];
    const pre = [0];
    const blank = () => pre.concat(Array(n + 1 - pre.length).fill(''));

    frames.push({
      note: 'We make a prefix array one longer than the input. prefix[0] = 0 means "the sum of zero numbers".',
      arrays: [
        { label: 'a', values: [...a] },
        { label: 'prefix', values: blank(), cls: { 0: 'ok' } }
      ],
      vars: { n, 'prefix[0]': 0 }
    });

    for (let i = 0; i < n; i++) {
      pre.push(pre[i] + a[i]);
      const aCls = { [i]: 'cur' };
      const pCls = { [i]: 'cmp', [i + 1]: 'ok' };
      frames.push({
        note: `prefix[${i + 1}] = prefix[${i}] + a[${i}] = ${pre[i]} + ${a[i]} = ${pre[i + 1]}. It is the total of the first ${i + 1} number${i ? 's' : ''}.`,
        arrays: [
          { label: 'a', values: [...a], cls: aCls, ptrs: { [i]: 'i' } },
          { label: 'prefix', values: blank(), cls: pCls }
        ],
        vars: { i, 'prefix[i + 1]': pre[i + 1] }
      });
    }

    const win = {};
    for (let k = l; k <= r; k++) win[k] = 'win';
    frames.push({
      note: `Now the question: what is the sum of a[${l}] to a[${r}]? Instead of adding them one by one, we look up two prefix values.`,
      arrays: [
        { label: 'a', values: [...a], cls: win, ptrs: { [l]: 'l', [r]: 'r' } },
        { label: 'prefix', values: [...pre] }
      ],
      vars: { l, r }
    });

    const ans = pre[r + 1] - pre[l];
    frames.push({
      note: `prefix[${r + 1}] = ${pre[r + 1]} is the total up to and including a[${r}]. prefix[${l}] = ${pre[l]} is the total of everything before a[${l}]. Subtract: ${pre[r + 1]} − ${pre[l]} = ${ans}.`,
      arrays: [
        { label: 'a', values: [...a], cls: win, ptrs: { [l]: 'l', [r]: 'r' } },
        { label: 'prefix', values: [...pre], cls: { [l]: 'cur', [r + 1]: 'ans' } }
      ],
      vars: { l, r, 'prefix[r + 1]': pre[r + 1], 'prefix[l]': pre[l], 'prefix[r + 1] - prefix[l]': ans }
    });

    frames.push({
      note: `The sum of a[${l}..${r}] is ${ans}. Building the prefix array took one pass; every later question takes just one subtraction.`,
      arrays: [
        { label: 'a', values: [...a], cls: win },
        { label: 'prefix', values: [...pre], cls: { [l]: 'cur', [r + 1]: 'ans' } }
      ],
      vars: { 'prefix[r + 1] - prefix[l]': ans },
      done: true,
      result: String(ans)
    });
    return frames;
  }
});
