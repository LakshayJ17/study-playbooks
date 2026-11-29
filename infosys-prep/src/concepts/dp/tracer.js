TRACE.register('dp', {
  inputs: [
    { id: 'money', label: 'money (money in each house)', value: '2 7 9 3 1' }
  ],
  run(inp, T) {
    const m = T.ints(inp.money, 'money');
    T.check(m.length <= 12, 'Use 12 houses or fewer so the steps stay readable.');
    T.check(m.every(x => x >= 0), 'Money cannot be negative.');

    const n = m.length;
    const dp = Array(n).fill('?');
    const frames = [];
    const rows = (moneyCls, dpCls, i) => {
      const a = { label: 'money', values: [...m], cls: moneyCls || {} };
      const d = { label: 'dp', values: [...dp], cls: dpCls || {} };
      if (i !== undefined) { a.ptrs = { [i]: 'i' }; }
      return [a, d];
    };

    frames.push({
      note: '<b>State:</b> dp[i] = the most money we can take from houses 0 to i, never robbing two neighbours. We fill dp from left to right. "?" means not filled yet.',
      arrays: rows(),
      vars: {}
    });

    dp[0] = m[0];
    frames.push({
      note: `<b>Base case.</b> With only house 0, the best plan is to rob it. dp[0] = ${m[0]}.`,
      arrays: rows({ 0: 'cur' }, { 0: 'ok' }, 0),
      vars: { 'dp[0]': dp[0] }
    });

    if (n > 1) {
      dp[1] = Math.max(m[0], m[1]);
      frames.push({
        note: `<b>Base case.</b> Houses 0 and 1 are neighbours, so we rob only one. Take the richer: max(${m[0]}, ${m[1]}) = ${dp[1]}.`,
        arrays: rows({ 0: 'cmp', 1: 'cur' }, { 1: 'ok' }, 1),
        vars: { 'dp[1]': dp[1] }
      });
    }

    for (let i = 2; i < n; i++) {
      const skip = dp[i - 1];
      const rob = dp[i - 2] + m[i];
      frames.push({
        note: `House ${i} has ${m[i]}. <b>Skip it:</b> keep dp[${i - 1}] = ${skip}. <b>Rob it:</b> house ${i - 1} must be left alone, so take dp[${i - 2}] + ${m[i]} = ${rob}.`,
        arrays: rows({ [i]: 'cur' }, { [i - 1]: 'cmp', [i - 2]: 'cmp', [i]: 'cur' }, i),
        vars: { skip, rob }
      });
      dp[i] = Math.max(skip, rob);
      let why;
      if (rob > skip) why = `Robbing wins (${rob} &gt; ${skip}).`;
      else if (skip > rob) why = `Skipping wins (${skip} &gt; ${rob}).`;
      else why = `Both choices give ${skip}, so either is fine.`;
      frames.push({
        note: `${why} Write dp[${i}] = ${dp[i]} in the table.`,
        arrays: rows({ [i]: 'cur' }, { [i]: 'ok' }, i),
        vars: { skip, rob, ['dp[' + i + ']']: dp[i] }
      });
    }

    // walk back to find which houses were robbed
    const robbed = {};
    let i = n - 1;
    while (i >= 0) {
      if (i === 0) { robbed[0] = 'ans'; break; }
      if (i === 1) { robbed[m[1] >= m[0] ? 1 : 0] = 'ans'; break; }
      if (dp[i] === dp[i - 1]) { i -= 1; }
      else { robbed[i] = 'ans'; i -= 2; }
    }
    const list = Object.keys(robbed).map(Number).sort((a, b) => a - b);
    frames.push({
      note: `The last cell, dp[${n - 1}] = ${dp[n - 1]}, is the answer for ${n === 1 ? 'the only house' : 'all ' + n + ' houses'}. Walking back through the table, the robbed house${list.length === 1 ? ' is' : 's are'} ${list.join(', ')} (${list.map(k => m[k]).join(' + ')} = ${dp[n - 1]}).`,
      arrays: rows(robbed, { [n - 1]: 'ans' }),
      vars: { n, ['dp[' + (n - 1) + ']']: dp[n - 1] },
      done: true,
      result: String(dp[n - 1])
    });
    return frames;
  }
});
