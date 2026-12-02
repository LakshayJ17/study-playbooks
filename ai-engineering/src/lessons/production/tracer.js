TRACE.register('cost-at-scale', {
  inputs: [
    { id: 'users', label: 'Users', value: '1000' },
    { id: 'per', label: 'Messages per user per day', value: '20' },
    { id: 'tin', label: 'Input tokens per message', value: '1500' },
    { id: 'tout', label: 'Output tokens per message', value: '300' }
  ],
  run(inp, T) {
    const users = T.int(inp.users, 'Users');
    const per = T.int(inp.per, 'Messages per user per day');
    const tin = T.int(inp.tin, 'Input tokens per message');
    const tout = T.int(inp.tout, 'Output tokens per message');
    T.check(users >= 1 && users <= 10000000, 'Use between 1 and 1,00,00,000 (10 million) users.');
    T.check(per >= 1 && per <= 1000, 'Use between 1 and 1,000 messages per user per day.');
    T.check(tin >= 1 && tin <= 1000000 && tout >= 1 && tout <= 128000, 'Use 1 to 1,000,000 input tokens and 1 to 128,000 output tokens per message.');

    // Example prices in dollars per million tokens (input, output); real prices vary by provider
    const models = [
      ['small model', 0.10, 0.50], ['lab 21 example', 1.00, 4.00], ['medium model', 2.00, 10.00], ['large model', 4.00, 20.00]
    ];
    const commas = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const big = n => commas(String(n));
    const money = x => {
      const [w, f] = x.toFixed(2).split('.');
      return '$' + commas(w) + '.' + f;
    };
    const frames = [];
    const msgs = users * per;
    const inTok = msgs * tin;
    const outTok = msgs * tout;
    const mIn = inTok / 1e6, mOut = outTok / 1e6;

    frames.push({
      note: `${big(users)} users × ${per} messages each = <b>${big(msgs)}</b> messages a day. Every message is one API call, and every call is billed by its tokens.`,
      vars: { users: big(users), 'messages per user': per, 'messages a day': big(msgs) }
    });
    frames.push({
      note: `Each call sends about ${big(tin)} input tokens (system prompt, history, the new message). ${big(msgs)} × ${big(tin)} = <b>${big(inTok)}</b> input tokens a day, which is ${T.r(mIn)} million.`,
      vars: { 'messages a day': big(msgs), 'input tokens a day': big(inTok), 'in millions': T.r(mIn) }
    });
    frames.push({
      note: `Each reply is about ${big(tout)} tokens. ${big(msgs)} × ${big(tout)} = <b>${big(outTok)}</b> output tokens a day (${T.r(mOut)} million). Output costs 4 to 5 times more per token than input at these example prices.`,
      vars: { 'input tokens a day': big(inTok), 'output tokens a day': big(outTok), 'in millions': T.r(mOut) }
    });

    const costs = [];
    const top = mIn * models[3][1] + mOut * models[3][2];
    models.forEach(([name, pin, pout], k) => {
      const a = mIn * pin, b = mOut * pout;
      costs.push({ name, day: a + b, pin, pout });
      frames.push({
        note: `<b>${name}</b> at $${pin.toFixed(2)} in and $${pout.toFixed(2)} out per million: ${T.r(mIn)} × ${pin.toFixed(2)} = ${money(a)}, plus ${T.r(mOut)} × ${pout.toFixed(2)} = ${money(b)}. Total <b>${money(a + b)} a day</b>.`,
        bars: { label: 'cost per day (dollars)', max: T.r(top, 2), items: costs.map((c, i) => ({ k: c.name, v: T.r(c.day, 2), show: money(c.day), cls: i === k ? 'cur' : '' })) },
        vars: { 'this model per day': money(a + b) }
      });
    });

    const cheap = costs[0], large = costs[3];
    frames.push({
      note: `Over a 30-day month the gap grows: ${money(cheap.day * 30)} on the small model against ${money(large.day * 30)} on the large one. Per message that is $${T.r(cheap.day / msgs, 5)} against $${T.r(large.day / msgs, 5)}.`,
      table: {
        title: 'The same traffic at each example price',
        rowLabels: costs.map(c => c.name),
        colLabels: ['per day', 'per month (30 days)', 'per message'],
        cells: costs.map(c => [money(c.day), money(c.day * 30), '$' + T.r(c.day / msgs, 5)]),
        cls: { '0,0': 'win', '0,1': 'win', '0,2': 'win' }
      }
    });
    frames.push({
      note: `The large model costs ${T.r(large.day / cheap.day, 1)} times as much as the small one for the same traffic. So send simple jobs (routing, short classification) to the cheap model, keep the strong model for hard reasoning, and check both on your eval before switching.`,
      bars: { label: 'cost per day (dollars)', max: T.r(top, 2), items: costs.map((c, i) => ({ k: c.name, v: T.r(c.day, 2), show: money(c.day), cls: i === 0 ? 'win' : i === 3 ? 'ans' : '' })) },
      vars: { 'large ÷ small': T.r(large.day / cheap.day, 1) },
      done: true, result: `large ${money(large.day)} a day, small ${money(cheap.day)} a day`, resultLabel: 'Daily bill'
    });
    return frames;
  }
});
