TRACE.register('coin-change', {
  inputs: [
    { id: 'coins', label: 'coins (coin values)', value: '1 5 6 9' },
    { id: 'amount', label: 'amount', value: '11' }
  ],
  run(inp, T) {
    const coins = T.ints(inp.coins, 'Coin values');
    const amount = T.int(inp.amount, 'Amount');
    T.check(coins.every(c => c > 0), 'Coin values must be positive.');
    T.check(coins.length <= 6, 'Use 6 coin types or fewer so the steps stay readable.');
    T.check(amount >= 0 && amount <= 15, 'Use an amount from 0 to 15 so the table fits on screen.');

    const INF = amount + 1;
    const show = v => (v === INF ? '∞' : v);
    const dp = Array(amount + 1).fill(INF);
    dp[0] = 0;
    const frames = [];
    const cols = T.range(amount + 1).map(String);

    function table(cls) {
      return { title: 'dp[x] = fewest coins for x', rowLabels: ['dp'], colLabels: cols, cells: [dp.map(show)], cls: cls || {} };
    }

    frames.push({
      note: `dp[x] will hold the fewest coins that make exactly x. dp[0] = 0 because zero coins make zero. Everything else starts at INF = amount + 1 = ${INF}, shown as ∞ (unknown / impossible).`,
      arrays: [{ label: 'coins', values: [...coins] }],
      table: table({ '0,0': 'ok' }),
      vars: { amount, INF, x: 0 }
    });

    for (let x = 1; x <= amount; x++) {
      const tries = [];
      let bestCoin = null;
      for (const c of coins) {
        if (c > x) { tries.push(`coin ${c} is too big`); continue; }
        const cand = dp[x - c] === INF ? INF : dp[x - c] + 1;
        tries.push(dp[x - c] === INF ? `coin ${c}: dp[${x - c}] is ∞, no good` : `coin ${c}: dp[${x - c}] + 1 = ${cand}`);
        if (cand < dp[x]) { dp[x] = cand; bestCoin = c; }
      }
      const cls = { ['0,' + x]: dp[x] === INF ? 'bad' : 'cur' };
      if (bestCoin != null) cls['0,' + (x - bestCoin)] = 'cmp';
      frames.push({
        note: `Amount ${x}. Try each coin as the last coin: ${tries.join('; ')}. ` +
          (dp[x] === INF ? `None works, so dp[${x}] stays ∞.` : `Best is ${dp[x]} (last coin ${bestCoin}), so dp[${x}] = ${dp[x]}.`),
        arrays: [{ label: 'coins', values: [...coins], cls: bestCoin != null ? { [coins.indexOf(bestCoin)]: 'ok' } : {} }],
        table: table(cls),
        vars: { x, 'dp[x]': show(dp[x]) }
      });
    }

    const ans = dp[amount] === INF ? -1 : dp[amount];
    frames.push({
      note: ans === -1
        ? `dp[${amount}] is still ∞, so no mix of coins makes ${amount}. Print -1.`
        : `The table is full. dp[${amount}] = ${ans}, so ${ans} coin${ans === 1 ? '' : 's'} is the minimum.`,
      table: table({ ['0,' + amount]: ans === -1 ? 'bad' : 'ans' }),
      vars: { 'dp[amount]': show(dp[amount]), printed: ans },
      done: true,
      result: String(ans)
    });
    return frames;
  }
});
