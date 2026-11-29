TRACE.register('knapsack', {
  inputs: [
    { id: 'W', label: 'W (capacity)', value: '4' },
    { id: 'wt', label: 'wt (weights)', value: '4 5 1' },
    { id: 'val', label: 'val (values)', value: '1 2 3' }
  ],
  run(inp, T) {
    const W = T.int(inp.W, 'W (capacity)');
    const wt = T.ints(inp.wt, 'wt (weights)');
    const val = T.ints(inp.val, 'val (values)');
    T.check(wt.length === val.length, 'Give one value for every weight (the two lists need the same length).');
    T.check(wt.length >= 1, 'Give at least one item.');
    T.check(W >= 0 && W <= 10, 'Use a capacity W from 0 to 10 so the boxes fit on screen.');
    T.check(wt.length <= 5, 'Use 5 items or fewer so the steps stay readable.');
    T.check(wt.every(x => x > 0) && val.every(x => x >= 0), 'Weights must be positive and values must not be negative.');

    const n = wt.length;
    const dp = Array(W + 1).fill(0);          // the code's one row
    const rows = [[...dp]];                    // copies of dp after each item, only for the picture
    const rowLabels = ['start'];
    const frames = [];
    const LABEL = 'dp (box number = capacity w)';

    function history(cls) {
      return {
        title: 'dp after each item (the code keeps only the newest row)',
        rowLabels: [...rowLabels],
        colLabels: T.range(W + 1).map(w => 'w=' + w),
        cells: rows.map(r => [...r]),
        cls: cls || {}
      };
    }

    frames.push({
      note: `dp has W + 1 = ${W + 1} boxes, dp[0] to dp[${W}]. dp[w] = the best value that fits in capacity w, using the items seen so far. No items yet, so every box is 0.`,
      arrays: [{ label: LABEL, values: [...dp] }],
      table: history(),
      vars: { n, W }
    });

    for (let i = 0; i < n; i++) {
      if (wt[i] > W) {
        frames.push({
          note: `i = ${i}: wt[${i}] = ${wt[i]}, val[${i}] = ${val[i]}. The loop runs w from W = ${W} down to wt[${i}] = ${wt[i]}, but ${W} is already below ${wt[i]}, so it does not run at all. This item fits in no capacity; dp stays the same.`,
          arrays: [{ label: LABEL, values: [...dp] }],
          table: history(),
          vars: { i, 'wt[i]': wt[i], 'val[i]': val[i] }
        });
      } else {
        frames.push({
          note: `i = ${i}: wt[${i}] = ${wt[i]}, val[${i}] = ${val[i]}. The loop runs w from W = ${W} down to wt[${i}] = ${wt[i]}. Every box it reads on its way down still holds the value from before this item.`,
          arrays: [{ label: LABEL, values: [...dp] }],
          table: history(),
          vars: { i, 'wt[i]': wt[i], 'val[i]': val[i] }
        });
        for (let w = W; w >= wt[i]; w--) {
          const r = w - wt[i];
          const take = dp[r] + val[i];
          const old = dp[w];
          const cls = {};
          for (let x = w + 1; x <= W; x++) cls[x] = 'win';
          cls[r] = 'cmp';
          cls[w] = 'cur';
          let note = `w = ${w}: take = dp[${w} - ${wt[i]}] + val[${i}] = dp[${r}] + ${val[i]} = ${dp[r]} + ${val[i]} = ${take}. `;
          if (take > old) {
            dp[w] = take;
            note += `${take} is more than dp[${w}] = ${old}, so dp[${w}] becomes ${take}.`;
          } else {
            note += `${take} is not more than dp[${w}] = ${old}, so dp[${w}] stays ${old} (leave the item).`;
          }
          frames.push({
            note,
            arrays: [{ label: LABEL, values: [...dp], cls, ptrs: { [w]: 'w' } }],
            table: history(),
            vars: { i, w, 'w - wt[i]': r, take, 'dp[w]': dp[w] }
          });
        }
      }
      rows.push([...dp]);
      rowLabels.push(`after i = ${i} (wt ${wt[i]}, val ${val[i]})`);
      let below = '';
      if (wt[i] <= W) {
        const boxes = wt[i] === 1 ? 'Box dp[0] was' : `Boxes dp[0] to dp[${wt[i] - 1}] were`;
        below = ` ${boxes} not touched: capacity below ${wt[i]} cannot hold this item, so leaving it is the only choice.`;
      }
      frames.push({
        note: `Item i = ${i} is done. dp is now [${dp.join(', ')}], the new row in the table.${below}`,
        arrays: [{ label: LABEL, values: [...dp] }],
        table: history({ [`${rows.length - 1},0`]: 'cur' }),
        vars: { i }
      });
    }

    // which items were taken: a row that differs from the row above at capacity w means that item was taken
    const taken = [];
    const cls = {};
    let w = W;
    for (let r = n; r >= 1; r--) {
      if (rows[r][w] !== rows[r - 1][w]) {
        taken.push(r - 1);
        cls[`${r},${w}`] = 'ans';
        w -= wt[r - 1];
      } else {
        cls[`${r},${w}`] = 'win';
      }
    }
    taken.reverse();
    frames.push({
      note: `The answer is dp[W] = dp[${W}] = ${dp[W]}. (Which items? Walk up the table from the last row: where a row differs from the one above, that item was taken: ` +
        (taken.length ? taken.map(i => `i = ${i}`).join(', ') : 'none') + '.)',
      arrays: [{ label: LABEL, values: [...dp], cls: { [W]: 'ans' } }],
      table: history(cls),
      vars: { 'dp[W]': dp[W], taken: taken.length ? taken.map(i => 'i = ' + i).join(', ') : 'none' },
      done: true,
      result: String(dp[W])
    });
    return frames;
  }
});
