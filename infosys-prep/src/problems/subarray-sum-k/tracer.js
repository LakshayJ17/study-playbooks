TRACE.register('subarray-sum-k', {
  inputs: [
    { id: 'target', label: 'target', value: '3' },
    { id: 'profits', label: 'profits (one per day, a loss is negative)', value: '3 4 -7 3 1 2' }
  ],
  run(inp, T) {
    const target = T.int(inp.target, 'target');
    const profits = T.ints(inp.profits, 'profits');
    T.check(profits.length <= 10, 'Use 10 days or fewer so the steps stay readable.');

    const n = profits.length;
    const frames = [];
    const seen = new Map([[0, 1]]);   // running total -> how many times it has appeared
    const totals = [0];               // totals[d] = total after day d (totals[0] = before day 1)
    let count = 0;

    // profit row gets an empty cell at index 0, so "day d" sits right above "total after day d"
    const profitRow = ['–', ...profits];
    function days(cls, ptrs) {
      return { label: 'profits (day 1, 2, ...)', values: [...profitRow], cls: Object.assign({ 0: 'dim' }, cls), ptrs: ptrs || {} };
    }
    function totalsRow(cls) {
      return { label: 'total after day (0 = before day 1)', values: [...totals], cls: cls || {} };
    }
    function mapTable(hl) {
      const keys = [...seen.keys()];
      const cls = {};
      for (const [key, c] of Object.entries(hl || {})) {
        const j = keys.indexOf(Number(key));
        if (j >= 0) cls['0,' + j] = c;
      }
      return { title: 'seen: for each running total, how many times it appeared', rowLabels: ['times'], colLabels: keys.map(String), cells: [keys.map(key => seen.get(key))], cls };
    }
    const range = (l, r) => (l === r ? `day ${l}` : `days ${l} to ${r}`);

    frames.push({
      note: `The profits are ${profits.join(', ')}, one per day, day 1 first. We count the stretches of back-to-back days that add up to target = ${target}. The running total (total) is the sum of all days so far. Before day 1 it is 0, and we write it in the map: seen[0] = 1. This lets a stretch start on day 1.`,
      arrays: [days({}), totalsRow({ 0: 'cur' })],
      table: mapTable({ 0: 'cur' }),
      vars: { total: 0, count: 0 }
    });

    for (let d = 1; d <= n; d++) {
      const profit = profits[d - 1];
      const total = totals[d - 1] + profit;
      totals.push(total);
      const before = total - target;
      const found = seen.get(before) || 0;
      count += found;

      const dcls = {}, tcls = {};
      for (let e = 1; e < d; e++) dcls[e] = 'dim';
      dcls[d] = 'cur';
      const starts = [];
      for (let e = 0; e < d; e++) {
        if (totals[e] === before) { tcls[e] = 'ok'; starts.push(e); }
      }
      tcls[d] = 'cur';
      const shown = starts.slice(0, 3).map(e => {
        const cls = {};
        for (let q = 1; q <= n; q++) cls[q] = 'dim';
        for (let q = e + 1; q <= d; q++) cls[q] = 'ans';
        return { label: `sum of ${range(e + 1, d)} = ${target}`, values: [...profitRow], cls: Object.assign(cls, { 0: 'dim' }) };
      });
      const shownProfit = profit < 0 ? `(${profit})` : String(profit);
      let note = `Day ${d}: profit = ${profit}. total = ${totals[d - 1]} + ${shownProfit} = <b>${total}</b>. ` +
        `A stretch ending today adds up to ${target} when the total just before it was total &minus; target = ${total} &minus; ${target < 0 ? `(${target})` : target} = <b>${before}</b>.`;
      if (found === 0) note += ` The map has no ${before}, so no stretch ends today.`;
      else note += ` seen[${before}] = <b>${found}</b> (green), so ${found} stretch${found === 1 ? '' : 'es'} end${found === 1 ? 's' : ''} today: ` +
        starts.map(e => range(e + 1, d)).join(', ') + `. count = ${count}.`;
      frames.push({
        note,
        arrays: [days(dcls, { [d]: 'day' }), totalsRow(tcls), ...shown],
        table: mapTable(found ? { [before]: 'ok' } : null),
        vars: { profit, total, 'before = total - target': before, 'seen[before]': found, count }
      });

      seen.set(total, (seen.get(total) || 0) + 1);
      frames.push({
        note: `Only now store today's total: seen[${total}] becomes ${seen.get(total)}.` + (d < n ? ` Later days can start a stretch right after day ${d}.` : ''),
        arrays: [days(Object.assign({}, dcls), { [d]: 'day' }), totalsRow({ [d]: 'cur' })],
        table: mapTable({ [total]: 'cur' }),
        vars: { profit, total, count }
      });
    }

    frames.push({
      note: count
        ? `All ${n} days are done, in one pass. <b>${count}</b> stretch${count === 1 ? '' : 'es'} add${count === 1 ? 's' : ''} up to exactly ${target}.`
        : `All ${n} days are done. No stretch adds up to exactly ${target}, so the answer is 0.`,
      arrays: [days({}), totalsRow({})],
      table: mapTable(null),
      vars: { count },
      done: true,
      result: String(count)
    });
    return frames;
  }
});
