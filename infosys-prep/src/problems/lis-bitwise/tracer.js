TRACE.register('lis-bitwise', {
  inputs: [
    { id: 'a', label: 'a (the array)', value: '17 16 12 2 8 17 17' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'Array');
    T.check(a.length <= 10, 'Use 10 numbers or fewer so the steps stay readable.');
    T.check(a.every(x => x >= 0 && x <= 1e9), 'Use numbers from 0 to 1000000000 for this problem.');

    const ok = (x, y) => x < y && (x & y) * 2 < (x | y);
    const dp = a.map(() => 1);
    const bin = a.map(x => x.toString(2));
    const frames = [];

    frames.push({
      note: 'dp[i] will hold the length of the best valid chain that <b>ends</b> at position i. Every element alone is a chain of length 1, so dp starts as all 1s.',
      arrays: [
        { label: 'a', values: [...a] },
        { label: 'binary', values: [...bin] },
        { label: 'dp', values: [...dp] }
      ],
      vars: { 'max(dp)': 1 }
    });

    for (let i = 1; i < a.length; i++) {
      const cls = {};
      const good = [];
      const reasons = [];
      for (let j = 0; j < i; j++) {
        if (ok(a[j], a[i])) {
          cls[j] = 'ok';
          good.push(j);
        } else {
          cls[j] = 'bad';
          if (a[j] >= a[i]) reasons.push(`${a[j]} is not smaller`);
          else reasons.push(`${a[j]} &amp; ${a[i]} = ${a[j] & a[i]}, doubled ${(a[j] & a[i]) * 2} is not below ${a[j] | a[i]}`);
        }
      }
      cls[i] = 'cur';
      let pick = -1;
      for (const j of good) if (pick === -1 || dp[j] > dp[pick]) pick = j;
      if (pick !== -1) dp[i] = dp[pick] + 1;
      const dpCls = Object.assign({}, cls);
      if (pick !== -1) dpCls[pick] = 'ans';
      let note = `Now i = ${i}, value ${a[i]}. Green earlier values may come right before it; red ones may not.`;
      const bitReason = reasons.find(r => r.includes('doubled'));
      if (reasons.length) note += ` (For example: ${bitReason || reasons[0]}.)`;
      if (pick !== -1) note += ` The best green one is dp[${pick}] = ${dp[pick]}, so dp[${i}] = ${dp[pick]} + 1 = ${dp[i]}.`;
      else note += ` No earlier value works, so dp[${i}] stays 1.`;
      frames.push({
        note,
        arrays: [
          { label: 'a', values: [...a], cls, ptrs: Object.assign({ [i]: 'i' }, pick !== -1 ? { [pick]: 'j' } : {}) },
          { label: 'binary', values: [...bin], cls: Object.assign({}, cls) },
          { label: 'dp', values: [...dp], cls: dpCls }
        ],
        vars: { 'max(dp)': Math.max(...dp) }
      });
    }

    const best = Math.max(...dp);
    const end = dp.indexOf(best);
    frames.push({
      note: `The largest value in dp is ${best} (it ends at position ${end}, value ${a[end]}). That is the answer: answer = max(dp) = ${best}.`,
      done: true,
      result: String(best),
      arrays: [{ label: 'dp', values: [...dp], cls: { [end]: 'ans' } }],
      vars: { 'max(dp)': best }
    });
    return frames;
  }
});

// Level 2: the code shown on the page (sol.py / Main.java), with the best[] table of bit lengths.
TRACE.register('lis-bitwise-code', {
  inputs: [
    { id: 'a', label: 'a (the array)', value: '17 16 12 2 8 17 17' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'Array');
    T.check(a.length >= 1, 'Type at least one number.');
    T.check(a.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(a.every(x => x >= 0 && x <= 1e9), 'Use numbers from 0 to 1000000000 for this problem.');

    const bitLen = x => (x === 0 ? 0 : x.toString(2).length);
    const Ls = a.map(bitLen);
    const top = Math.max(...Ls);                 // show best[0 .. top]; the other slots stay 0
    const best = Array(top + 1).fill(0);
    const colLabels = T.range(top + 1).map(L => `L=${L}`);
    const frames = [];
    const table = cls => ({ title: 'best[L] = longest chain ending with bit length L', rowLabels: ['best'], colLabels, cells: [[...best]], cls: cls || {} });

    frames.push({
      note: `The code keeps one box best[L] for every bit length L. All boxes start at 0. (The code has 64 boxes; only L = 0 to ${top} are needed for these numbers.)`,
      arrays: [
        { label: 'a', values: [...a] },
        { label: 'L (bit length)', values: [...Ls] }
      ],
      table: table(),
      vars: { x: '-', L: '-', cur: '-' }
    });

    a.forEach((x, i) => {
      const L = Ls[i];
      const below = best.slice(0, L);
      const m = below.length ? Math.max(...below) : 0;
      const cur = 1 + m;
      const old = best[L];
      best[L] = Math.max(best[L], cur);
      const cls = {};
      for (let s = 0; s < L; s++) cls['0,' + s] = 'cmp';
      cls['0,' + L] = best[L] > old ? 'ok' : 'cur';
      const from = L === 0
        ? 'L is 0, so there are no smaller bit lengths: cur = 1 + 0 = 1.'
        : `The boxes best[0] to best[${L - 1}] (smaller bit lengths) hold at most ${m}, so cur = 1 + ${m} = ${cur}.`;
      const upd = best[L] > old
        ? `best[${L}] becomes max(${old}, ${cur}) = ${best[L]}.`
        : `best[${L}] stays max(${old}, ${cur}) = ${best[L]}.`;
      frames.push({
        note: `x = ${x} is ${x.toString(2)} in binary, so L = ${L}. ${from} ${upd}` + (old > 0 && L > 0 ? ` (best[${L}] itself is not used: an equal bit length cannot come right before x.)` : ''),
        arrays: [
          { label: 'a', values: [...a], cls: Object.assign(T.range(i).reduce((o, k) => (o[k] = 'dim', o), {}), { [i]: 'cur' }), ptrs: { [i]: 'x' } },
          { label: 'L (bit length)', values: [...Ls], cls: { [i]: 'cur' } }
        ],
        table: table(cls),
        vars: { x, L, cur }
      });
    });

    const answer = Math.max(...best);
    const at = best.indexOf(answer);
    frames.push({
      note: `Every number is done. The answer is the biggest box: max(best) = best[${at}] = <b>${answer}</b>.`,
      table: table({ ['0,' + at]: 'ans' }),
      vars: { answer },
      done: true,
      result: String(answer)
    });
    return frames;
  }
});
