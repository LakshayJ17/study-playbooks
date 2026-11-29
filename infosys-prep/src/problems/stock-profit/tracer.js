TRACE.register('stock-profit', {
  inputs: [
    { id: 'p', label: 'price (one number per day)', value: '6 2 9 5 1 4' }
  ],
  run(inp, T) {
    const price = T.ints(inp.p, 'price');
    T.check(price.length <= 14, 'Use 14 days or fewer so the steps stay readable.');
    T.check(price.every(x => x >= 0), 'Prices cannot be negative.');

    const n = price.length;
    const dayNo = T.range(n).map(i => i + 1);
    const frames = [];
    let minIdx = 0, best = 0, buy = -1, sell = -1;

    function rows(cls, ptrs) {
      return [
        { label: 'day', values: [...dayNo], cls: Object.assign({}, cls), idx: false },
        { label: 'price', values: [...price], cls: Object.assign({}, cls), ptrs: ptrs || {}, idx: false }
      ];
    }

    frames.push({
      note: `Day 1: price ${price[0]}. There is no earlier day, so we cannot sell yet. The code sets min_price = ${price[0]} (the cheapest price so far) and best = 0, which means "no trade".`,
      arrays: rows({ 0: 'cmp' }, { 0: 'min_price' }),
      vars: { min_price: price[0], best: 0 }
    });

    for (let i = 1; i < n; i++) {
      const p = price[i];
      const m = price[minIdx];
      const profit = p - m;
      const cls = {};
      for (let k = 0; k < i; k++) cls[k] = 'dim';
      cls[minIdx] = 'cmp';
      let note = `Day ${i + 1}: p = ${p}. If we sell today, we buy at the cheapest earlier price, min_price = ${m} (day ${minIdx + 1}). p &minus; min_price = ${p} &minus; ${m} = <b>${profit}</b>.`;
      if (profit > best) {
        best = profit; buy = minIdx; sell = i;
        cls[i] = 'ok';
        note += ` That beats the old best, so best = ${best}.`;
      } else {
        cls[i] = 'cur';
        note += profit < 0 ? ` That is a loss. best stays ${best}.` : ` Not better than best = ${best}.`;
      }
      const ptrs = { [minIdx]: 'min_price', [i]: 'p' };
      if (p < m) {
        note += ` Then, because ${p} is cheaper than ${m}, min_price becomes ${p}: day ${i + 1} is the new cheapest day to buy for later sales.`;
        minIdx = i;
      }
      frames.push({
        note,
        arrays: rows(cls, ptrs),
        vars: { p, 'p - min_price': profit, best, min_price: price[minIdx] }
      });
    }

    const fin = {};
    let endNote;
    if (best > 0) {
      fin[buy] = 'ans'; fin[sell] = 'ans';
      endNote = `Done in one pass. The best trade is buy on day ${buy + 1} at ${price[buy]} and sell on day ${sell + 1} at ${price[sell]}. Profit <b>${best}</b>.`;
      let hi = 0, lo = 0;
      price.forEach((x, k) => { if (x > price[hi]) hi = k; if (x < price[lo]) lo = k; });
      if (lo > hi && price[hi] - price[lo] > best) {
        endNote += ` Notice: highest minus lowest would be ${price[hi]} &minus; ${price[lo]} = ${price[hi] - price[lo]}, but the lowest price comes after the highest one, so that trade is not allowed.`;
      }
    } else if (n === 1) {
      endNote = 'There is only one day, so there is no later day to sell on. We do not trade: the answer is <b>0</b>.';
    } else {
      endNote = 'Done. No price is higher than an earlier price, so every trade loses money or breaks even. We do not trade: the answer is <b>0</b>.';
    }
    frames.push({
      note: endNote,
      arrays: rows(fin, {}),
      vars: { best },
      done: true,
      result: String(best)
    });
    return frames;
  }
});
