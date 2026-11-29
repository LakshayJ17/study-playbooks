TRACE.register('subarray-sum-k', {
  inputs: [
    { id: 'k', label: 'k (target)', value: '3' },
    { id: 'a', label: 'a (profit of each day, losses are negative)', value: '3 4 -7 3 1 2' }
  ],
  run(inp, T) {
    const k = T.int(inp.k, 'k');
    const a = T.ints(inp.a, 'a');
    T.check(a.length <= 10, 'Use 10 days or fewer so the steps stay readable.');

    const n = a.length;
    const frames = [];
    const seen = new Map([[0, 1]]);   // running total -> how many times it has appeared
    const prefix = [0];               // prefix[d] = total after day d (prefix[0] = before day 1)
    let count = 0;

    // profit row gets an empty cell at index 0, so "day d" sits right above "total after day d"
    const profitRow = ['–', ...a];
    function days(cls, ptrs) {
      return { label: 'a (profit on day)', values: [...profitRow], cls: Object.assign({ 0: 'dim' }, cls), ptrs: ptrs || {} };
    }
    function totals(cls) {
      return { label: 'prefix (total after day)', values: [...prefix], cls: cls || {} };
    }
    function mapTable(hl) {
      const keys = [...seen.keys()];
      const cls = {};
      for (const [key, c] of Object.entries(hl || {})) {
        const j = keys.indexOf(Number(key));
        if (j >= 0) cls['0,' + j] = c;
      }
      return { title: 'seen (prefix → times seen)', rowLabels: ['times'], colLabels: keys.map(String), cells: [keys.map(x => seen.get(x))], cls };
    }
    const range = (l, r) => (l === r ? `day ${l}` : `days ${l}–${r}`);

    frames.push({
      note: `Before day 1 the running total is prefix = 0. We write it in the map: seen[0] = 1. This lets a stretch start on day 1. We look for stretches that add up to k = ${k}.`,
      arrays: [days({}), totals({ 0: 'cur' })],
      table: mapTable({ 0: 'cur' }),
      vars: { prefix: 0, count: 0 }
    });

    for (let d = 1; d <= n; d++) {
      const x = a[d - 1];
      const total = prefix[d - 1] + x;
      prefix.push(total);
      const need = total - k;
      const c = seen.get(need) || 0;
      count += c;

      const dcls = {}, tcls = {};
      for (let e = 1; e < d; e++) dcls[e] = 'dim';
      dcls[d] = 'cur';
      const starts = [];
      for (let e = 0; e < d; e++) {
        if (prefix[e] === need) { tcls[e] = 'ok'; starts.push(e); }
      }
      tcls[d] = 'cur';
      const shown = starts.slice(0, 3).map(e => {
        const cls = {};
        for (let q = 1; q <= n; q++) cls[q] = 'dim';
        for (let q = e + 1; q <= d; q++) cls[q] = 'ans';
        return { label: `sum of ${range(e + 1, d)} = ${k}`, values: [...profitRow], cls: Object.assign(cls, { 0: 'dim' }) };
      });
      const xs = x < 0 ? `(${x})` : String(x);
      let note = `Day ${d}: x = ${x}. prefix = ${prefix[d - 1]} + ${xs} = <b>${total}</b>. ` +
        `A stretch ending today adds up to ${k} when an earlier prefix was prefix &minus; k = ${total} &minus; ${k < 0 ? `(${k})` : k} = <b>${need}</b>.`;
      if (c === 0) note += ` The map has no ${need}, so no stretch ends today.`;
      else note += ` seen[${need}] = <b>${c}</b> (green), so ${c} stretch${c === 1 ? '' : 'es'} end${c === 1 ? 's' : ''} today: ` +
        starts.map(e => range(e + 1, d)).join(', ') + `. count = ${count}.`;
      frames.push({
        note,
        arrays: [days(dcls, { [d]: 'x' }), totals(tcls), ...shown],
        table: mapTable(c ? { [need]: 'ok' } : null),
        vars: { x, prefix: total, 'prefix - k': need, 'seen[prefix - k]': c, count }
      });

      seen.set(total, (seen.get(total) || 0) + 1);
      frames.push({
        note: `Now store today's prefix: seen[${total}] becomes ${seen.get(total)}.` + (d < n ? ` Later days can start a stretch right after day ${d}.` : ''),
        arrays: [days(Object.assign({}, dcls), { [d]: 'x' }), totals({ [d]: 'cur' })],
        table: mapTable({ [total]: 'cur' }),
        vars: { x, prefix: total, count }
      });
    }

    frames.push({
      note: count
        ? `All ${n} days are done, in one pass. <b>${count}</b> stretch${count === 1 ? '' : 'es'} add${count === 1 ? 's' : ''} up to exactly ${k}.`
        : `All ${n} days are done. No stretch adds up to exactly ${k}, so the answer is 0.`,
      arrays: [days({}), totals({})],
      table: mapTable(null),
      vars: { count },
      done: true,
      result: String(count)
    });
    return frames;
  }
});
