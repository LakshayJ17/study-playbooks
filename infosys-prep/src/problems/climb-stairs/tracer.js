TRACE.register('climb-stairs', {
  inputs: [
    { id: 'n', label: 'n (how many steps the staircase has)', value: '4' }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'Number of stairs n');
    T.check(n >= 1 && n <= 12, 'Use n from 1 to 12 so the table fits on screen. The code itself handles n up to 1,000,000.');

    const LIST_UPTO = 6;   // write out every way only while the lists stay short (13 ways at step 6)
    const frames = [];
    const ways = Array(n + 1).fill(null);
    const lists = [];      // lists[i] = every list of moves that reaches step i (small i only)
    const cols = T.range(n).map(j => `step ${j + 1}`);

    function table(cls) {
      return { title: 'ways[i] = the number of ways to reach step i', rowLabels: ['ways'], colLabels: cols, cells: [ways.slice(1).map(value => (value == null ? '' : value))], cls: cls || {} };
    }

    // calls made by plain recursion with no table: calls(i) = 1 + calls(i - 1) + calls(i - 2)
    const calls = [0, 1, 1];
    for (let i = 3; i <= Math.max(n, 2); i++) calls[i] = 1 + calls[i - 1] + calls[i - 2];

    frames.push({
      note: `The staircase has ${n} step${n === 1 ? '' : 's'}, and each move climbs 1 step or 2 steps. We want the number of different lists of moves that land exactly on step ${n}. The list ways will hold it: ways[i] = the number of ways to reach step i. We fill it from step 1 upwards and work out each cell only once.`,
      table: table(),
      vars: { n }
    });

    ways[1] = 1;
    lists[1] = ['1'];
    frames.push({
      note: 'We fill step 1 by hand. The only way to reach it is a single 1-step, because a 2-step would go past it. So ways[1] = 1.',
      table: table({ '0,0': 'ok' }),
      arrays: [{ label: 'ways to reach step 1', values: [...lists[1]], idx: false }],
      vars: { i: 1, 'ways[1]': 1 }
    });

    if (n >= 2) {
      ways[2] = 2;
      lists[2] = ['1+1', '2'];
      frames.push({
        note: 'We fill step 2 by hand. There are two ways to reach it: two 1-steps (1+1), or one 2-step (2). So ways[2] = 2.',
        table: table({ '0,1': 'ok' }),
        arrays: [{ label: 'ways to reach step 2', values: [...lists[2]], idx: false }],
        vars: { i: 2, 'ways[2]': 2 }
      });
    }

    for (let i = 3; i <= n; i++) {
      ways[i] = ways[i - 1] + ways[i - 2];
      const cls = { [`0,${i - 1}`]: 'cur', [`0,${i - 2}`]: 'cmp', [`0,${i - 3}`]: 'cmp' };
      const frame = {
        note: `Step ${i}. Every way to reach it ends with one last move. Either a 1-step from step ${i - 1}, which can be reached in ways[${i - 1}] = ${ways[i - 1]} way${ways[i - 1] === 1 ? '' : 's'}, or a 2-step from step ${i - 2}, which can be reached in ways[${i - 2}] = ${ways[i - 2]} way${ways[i - 2] === 1 ? '' : 's'}. The two groups never overlap, so ways[${i}] = ${ways[i - 1]} + ${ways[i - 2]} = <b>${ways[i]}</b>.`,
        table: table(cls),
        vars: { i, [`ways[${i - 1}]`]: ways[i - 1], [`ways[${i - 2}]`]: ways[i - 2], [`ways[${i}]`]: ways[i] }
      };
      if (i <= LIST_UPTO) {
        const end1 = lists[i - 1].map(w => w + '+1');
        const end2 = lists[i - 2].map(w => w + '+2');
        lists[i] = end1.concat(end2);
        frame.arrays = [
          { label: `ways to step ${i - 1}, then +1`, values: end1, idx: false },
          { label: `ways to step ${i - 2}, then +2`, values: end2, idx: false }
        ];
      }
      frames.push(frame);
    }

    frames.push({
      note: `The table is full. The answer is ways[${n}] = <b>${ways[n]}</b>. The brute force, which works out the same answers again and again, would make ${calls[n].toLocaleString('en-US')} calls for n = ${n}, and about 25 billion for n = 50. For big n, the code also keeps only the remainder after dividing by 1,000,000,007.`,
      table: table({ [`0,${n - 1}`]: 'ans' }),
      vars: { n, [`ways[${n}]`]: ways[n], 'calls without a table': calls[n] },
      done: true,
      result: String(ways[n])
    });
    return frames;
  }
});
