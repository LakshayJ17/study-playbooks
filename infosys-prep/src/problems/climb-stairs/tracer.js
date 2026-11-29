TRACE.register('climb-stairs', {
  inputs: [
    { id: 'n', label: 'n (number of stairs)', value: '4' }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'Number of stairs n');
    T.check(n >= 1 && n <= 12, 'Use n from 1 to 12 so the table fits on screen. The code itself handles n up to 1,000,000.');

    const LIST_UPTO = 6;   // write out every way only while the lists stay short (13 ways at step 6)
    const frames = [];
    const dp = Array(n + 1).fill(null);
    const ways = [];       // ways[i] = every list of moves that reaches step i (small i only)
    const cols = T.range(n).map(k => `step ${k + 1}`);

    function table(cls) {
      return { title: 'dp[i] = ways to reach step i', rowLabels: ['dp'], colLabels: cols, cells: [dp.slice(1).map(v => (v == null ? '' : v))], cls: cls || {} };
    }

    // calls made by plain recursion with no table: calls(i) = 1 + calls(i - 1) + calls(i - 2)
    const calls = [0, 1, 1];
    for (let i = 3; i <= Math.max(n, 2); i++) calls[i] = 1 + calls[i - 1] + calls[i - 2];

    frames.push({
      note: `dp[i] will hold the number of ways to reach step i. We fill it from step 1 up to step ${n}, and every cell is worked out only once.`,
      table: table(),
      vars: { n }
    });

    dp[1] = 1;
    ways[1] = ['1'];
    frames.push({
      note: 'Base case: step 1 can only be reached one way, a single 1-step. So dp[1] = 1.',
      table: table({ '0,0': 'ok' }),
      arrays: [{ label: 'ways to reach step 1', values: [...ways[1]], idx: false }],
      vars: { i: 1, 'dp[1]': 1 }
    });

    if (n >= 2) {
      dp[2] = 2;
      ways[2] = ['1+1', '2'];
      frames.push({
        note: 'Base case: step 2 can be reached two ways, 1+1 or one 2-step. So dp[2] = 2.',
        table: table({ '0,1': 'ok' }),
        arrays: [{ label: 'ways to reach step 2', values: [...ways[2]], idx: false }],
        vars: { i: 2, 'dp[2]': 2 }
      });
    }

    for (let i = 3; i <= n; i++) {
      dp[i] = dp[i - 1] + dp[i - 2];
      const cls = { [`0,${i - 1}`]: 'cur', [`0,${i - 2}`]: 'cmp', [`0,${i - 3}`]: 'cmp' };
      const frame = {
        note: `Step ${i}. The last move was a 1-step from step ${i - 1} (dp[${i - 1}] = ${dp[i - 1]} way${dp[i - 1] === 1 ? '' : 's'}) or a 2-step from step ${i - 2} (dp[${i - 2}] = ${dp[i - 2]} way${dp[i - 2] === 1 ? '' : 's'}). These two groups never overlap, so dp[${i}] = ${dp[i - 1]} + ${dp[i - 2]} = <b>${dp[i]}</b>.`,
        table: table(cls),
        vars: { i, [`dp[${i - 1}]`]: dp[i - 1], [`dp[${i - 2}]`]: dp[i - 2], [`dp[${i}]`]: dp[i] }
      };
      if (i <= LIST_UPTO) {
        const end1 = ways[i - 1].map(w => w + '+1');
        const end2 = ways[i - 2].map(w => w + '+2');
        ways[i] = end1.concat(end2);
        frame.arrays = [
          { label: `ways to step ${i - 1}, then +1`, values: end1, idx: false },
          { label: `ways to step ${i - 2}, then +2`, values: end2, idx: false }
        ];
      }
      frames.push(frame);
    }

    frames.push({
      note: `The table is full. The answer is dp[${n}] = <b>${dp[n]}</b>. Plain recursion with no table would make ${calls[n].toLocaleString('en-US')} calls for n = ${n}, and about 25 billion for n = 50. For big n, the code also takes % 1,000,000,007 after every addition.`,
      table: table({ [`0,${n - 1}`]: 'ans' }),
      vars: { n, [`dp[${n}]`]: dp[n], 'calls without a table': calls[n] },
      done: true,
      result: String(dp[n])
    });
    return frames;
  }
});
