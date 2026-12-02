TRACE.register('stock-profit', {
  inputs: [
    { id: 'prices', label: 'prices (the price on each day)', value: '6 2 9 5 1 4' }
  ],
  run(inp, T) {
    const prices = T.ints(inp.prices, 'prices');
    T.check(prices.length <= 14, 'Use 14 days or fewer so the steps stay readable.');
    T.check(prices.every(value => value >= 0), 'Prices cannot be negative.');

    const n = prices.length;
    const dayNo = T.range(n).map(i => i + 1);
    const frames = [];
    let cheapestDay = 0, best = 0, buy = -1, sell = -1;   // cheapestDay = position of the cheapest price so far

    function rows(cls, ptrs) {
      return [
        { label: 'day', values: [...dayNo], cls: Object.assign({}, cls), idx: false },
        { label: 'prices', values: [...prices], cls: Object.assign({}, cls), ptrs: ptrs || {}, idx: false }
      ];
    }

    frames.push({
      note: `The prices are ${prices.join(', ')}: one price per day, day 1 first. We want the biggest profit from buying on one day and selling on a later day, or 0 if no trade makes money. We walk the days in order. Day 1: price ${prices[0]}. <b>cheapest</b> (the cheapest price so far) starts as ${prices[0]}, and <b>best</b> (the best profit so far) starts as 0, which means "no trade". Selling on day 1 would give ${prices[0]} &minus; ${prices[0]} = 0, which changes nothing.`,
      arrays: rows({ 0: 'cmp' }, { 0: 'buy' }),
      vars: { cheapest: prices[0], best: 0 }
    });

    for (let i = 1; i < n; i++) {
      const price = prices[i];
      const cheapest = prices[cheapestDay];
      const profit = price - cheapest;
      const cls = {};
      for (let k = 0; k < i; k++) cls[k] = 'dim';
      cls[cheapestDay] = 'cmp';
      let note = `Day ${i + 1}: price = ${price}. If we sell today, we buy at the cheapest earlier price, cheapest = ${cheapest} (day ${cheapestDay + 1}). Profit = price &minus; cheapest = ${price} &minus; ${cheapest} = <b>${profit}</b>.`;
      if (profit > best) {
        best = profit; buy = cheapestDay; sell = i;
        cls[i] = 'ok';
        note += ` That beats the old best, so best = ${best}.`;
      } else {
        cls[i] = 'cur';
        note += profit < 0 ? ` That is a loss. best stays ${best}.` : ` Not better than best = ${best}.`;
      }
      const ptrs = { [cheapestDay]: 'buy', [i]: 'sell' };
      if (price < cheapest) {
        note += ` Then, because ${price} is cheaper than ${cheapest}, cheapest becomes ${price}: day ${i + 1} is the new cheapest day to buy for later sales.`;
        cheapestDay = i;
      }
      frames.push({
        note,
        arrays: rows(cls, ptrs),
        vars: { price, 'price - cheapest': profit, best, cheapest: prices[cheapestDay] }
      });
    }

    const fin = {};
    let endNote;
    if (best > 0) {
      fin[buy] = 'ans'; fin[sell] = 'ans';
      endNote = `Done in one pass. The best trade is buy on day ${buy + 1} at ${prices[buy]} and sell on day ${sell + 1} at ${prices[sell]}. Profit <b>${best}</b>.`;
      let highest = 0, lowest = 0;   // positions of the highest and lowest price
      prices.forEach((value, day) => { if (value > prices[highest]) highest = day; if (value < prices[lowest]) lowest = day; });
      if (lowest > highest && prices[highest] - prices[lowest] > best) {
        endNote += ` Notice: highest minus lowest would be ${prices[highest]} &minus; ${prices[lowest]} = ${prices[highest] - prices[lowest]}, but the lowest price comes after the highest one, so that trade is not allowed.`;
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
