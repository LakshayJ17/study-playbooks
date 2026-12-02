TRACE.register('dp', {
  inputs: [
    { id: 'money', label: 'money (money in each house)', value: '2 7 9 3 1' }
  ],
  run(inp, T) {
    const money = T.ints(inp.money, 'money');
    T.check(money.length <= 12, 'Use 12 houses or fewer so the steps stay readable.');
    T.check(money.every(value => value >= 0), 'Money cannot be negative.');

    const n = money.length;
    const best = Array(n).fill('?');   // best[i] = the most money from houses 0..i
    const frames = [];
    const rows = (moneyCls, bestCls, i) => {
      const moneyRow = { label: 'money', values: [...money], cls: moneyCls || {} };
      const bestRow = { label: 'best', values: [...best], cls: bestCls || {} };
      if (i !== undefined) { moneyRow.ptrs = { [i]: 'i' }; }
      return [moneyRow, bestRow];
    };

    frames.push({
      note: '<b>State:</b> best[i] = the most money we can take from houses 0 to i, never robbing two neighbours. We fill best from left to right. "?" means not filled yet.',
      arrays: rows(),
      vars: {}
    });

    best[0] = money[0];
    frames.push({
      note: `<b>Base case.</b> With only house 0, the best plan is to rob it. best[0] = ${money[0]}.`,
      arrays: rows({ 0: 'cur' }, { 0: 'ok' }, 0),
      vars: { 'best[0]': best[0] }
    });

    if (n > 1) {
      best[1] = Math.max(money[0], money[1]);
      frames.push({
        note: `<b>Base case.</b> Houses 0 and 1 are neighbours, so we rob only one. Take the richer: max(${money[0]}, ${money[1]}) = ${best[1]}. best[1] = ${best[1]}.`,
        arrays: rows({ 0: 'cmp', 1: 'cur' }, { 1: 'ok' }, 1),
        vars: { 'best[1]': best[1] }
      });
    }

    for (let i = 2; i < n; i++) {
      const skip = best[i - 1];
      const rob = best[i - 2] + money[i];
      frames.push({
        note: `House ${i} has ${money[i]}. <b>Skip it:</b> keep best[${i - 1}] = ${skip}. <b>Rob it:</b> house ${i - 1} must be left alone, so take best[${i - 2}] + ${money[i]} = ${rob}.`,
        arrays: rows({ [i]: 'cur' }, { [i - 1]: 'cmp', [i - 2]: 'cmp', [i]: 'cur' }, i),
        vars: { skip, rob }
      });
      best[i] = Math.max(skip, rob);
      let why;
      if (rob > skip) why = `Robbing wins (${rob} &gt; ${skip}).`;
      else if (skip > rob) why = `Skipping wins (${skip} &gt; ${rob}).`;
      else why = `Both choices give ${skip}, so either is fine.`;
      frames.push({
        note: `${why} Write best[${i}] = ${best[i]} in the table.`,
        arrays: rows({ [i]: 'cur' }, { [i]: 'ok' }, i),
        vars: { skip, rob, ['best[' + i + ']']: best[i] }
      });
    }

    // walk back to find which houses were robbed
    const robbed = {};
    let house = n - 1;
    while (house >= 0) {
      if (house === 0) { robbed[0] = 'ans'; break; }
      if (house === 1) { robbed[money[1] >= money[0] ? 1 : 0] = 'ans'; break; }
      if (best[house] === best[house - 1]) { house -= 1; }      // skipping this house gave the same total
      else { robbed[house] = 'ans'; house -= 2; }               // this house was robbed, so its neighbour was not
    }
    const robbedList = Object.keys(robbed).map(Number).sort((p, q) => p - q);
    frames.push({
      note: `The last cell, best[${n - 1}] = ${best[n - 1]}, is the answer for ${n === 1 ? 'the only house' : 'all ' + n + ' houses'}. Walking back through the table, the robbed house${robbedList.length === 1 ? ' is' : 's are'} ${robbedList.join(', ')} (${robbedList.map(h => money[h]).join(' + ')} = ${best[n - 1]}).`,
      arrays: rows(robbed, { [n - 1]: 'ans' }),
      vars: { n, ['best[' + (n - 1) + ']']: best[n - 1] },
      done: true,
      result: String(best[n - 1])
    });
    return frames;
  }
});
