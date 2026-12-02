TRACE.register('coin-change', {
  inputs: [
    { id: 'coins', label: 'coins (the value of each kind of coin)', value: '1 5 6 9' },
    { id: 'amount', label: 'amount (the total to make)', value: '11' }
  ],
  run(inp, T) {
    const coins = T.ints(inp.coins, 'Coin values');
    const amount = T.int(inp.amount, 'Amount');
    T.check(coins.every(coin => coin > 0), 'Coin values must be positive.');
    T.check(coins.length <= 6, 'Use 6 coin types or fewer so the steps stay readable.');
    T.check(amount >= 0 && amount <= 15, 'Use an amount from 0 to 15 so the table fits on screen.');

    const TOO_MANY = amount + 1;
    const show = count => (count === TOO_MANY ? '∞' : count);
    const fewest = Array(amount + 1).fill(TOO_MANY);
    fewest[0] = 0;
    const frames = [];
    const cols = T.range(amount + 1).map(String);

    function table(cls) {
      return { title: 'fewest[value] = the fewest coins that make exactly value', rowLabels: ['fewest'], colLabels: cols, cells: [fewest.map(show)], cls: cls || {} };
    }

    frames.push({
      note: `We have coins worth ${coins.join(', ')}, as many of each as we like. We want the fewest coins that add up to exactly ${amount}. The list fewest will hold, for every value from 0 to ${amount}, the fewest coins that make it. fewest[0] = 0, because zero coins make 0. Every other cell starts at TOO_MANY = ${TOO_MANY}, shown as ∞: it means "cannot make this yet".`,
      arrays: [{ label: 'coins', values: [...coins] }],
      table: table({ '0,0': 'ok' }),
      vars: { amount, TOO_MANY, value: 0 }
    });

    for (let value = 1; value <= amount; value++) {
      const tries = [];
      let bestCoin = null;
      for (const coin of coins) {
        if (coin > value) { tries.push(`the coin worth ${coin} is bigger than ${value}, so skip it`); continue; }
        const count = fewest[value - coin] === TOO_MANY ? TOO_MANY : fewest[value - coin] + 1;
        tries.push(fewest[value - coin] === TOO_MANY ? `last coin worth ${coin}: value ${value - coin} cannot be made (fewest[${value - coin}] is ∞), so no good` : `last coin worth ${coin}: fewest[${value - coin}] + 1 = ${count}`);
        if (count < fewest[value]) { fewest[value] = count; bestCoin = coin; }
      }
      const cls = { ['0,' + value]: fewest[value] === TOO_MANY ? 'bad' : 'cur' };
      if (bestCoin != null) cls['0,' + (value - bestCoin)] = 'cmp';
      frames.push({
        note: `Value ${value}. We try each coin as the last coin. The coins before it must make ${value} &minus; coin, and we already know the fewest coins for that smaller value: ${tries.join('; ')}. ` +
          (fewest[value] === TOO_MANY ? `No coin works, so value ${value} cannot be made and fewest[${value}] stays ∞.` : `The smallest is ${fewest[value]}, with a last coin worth ${bestCoin} on top of value ${value - bestCoin}. So fewest[${value}] = ${fewest[value]}.`),
        arrays: [{ label: 'coins', values: [...coins], cls: bestCoin != null ? { [coins.indexOf(bestCoin)]: 'ok' } : {} }],
        table: table(cls),
        vars: { value, 'fewest[value]': show(fewest[value]) }
      });
    }

    const answer = fewest[amount] === TOO_MANY ? -1 : fewest[amount];
    frames.push({
      note: answer === -1
        ? `fewest[${amount}] is still ∞, so no mix of coins makes exactly ${amount}. Print -1.`
        : `The table is full. fewest[${amount}] = ${answer}, so ${answer} coin${answer === 1 ? '' : 's'} is the fewest that make exactly ${amount}.`,
      table: table({ ['0,' + amount]: answer === -1 ? 'bad' : 'ans' }),
      vars: { 'fewest[amount]': show(fewest[amount]), printed: answer },
      done: true,
      result: String(answer)
    });
    return frames;
  }
});
