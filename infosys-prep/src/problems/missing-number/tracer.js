TRACE.register('missing-number', {
  inputs: [
    { id: 'n', label: 'n (the cards were numbered 1 to n)', value: '6' },
    { id: 'cards', label: 'cards (the n - 1 cards left)', value: '3 1 6 2 5' }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'n');
    T.check(n >= 1 && n <= 12, 'Use n from 1 to 12 so the steps stay readable.');
    const cards = T.str(inp.cards) === '' ? [] : T.ints(inp.cards, 'cards');
    T.check(cards.length === n - 1, `With n = ${n} the list should hold exactly ${n - 1} card${n - 1 === 1 ? '' : 's'}.`);
    T.check(cards.every(card => card >= 1 && card <= n), `Every card should be between 1 and ${n}.`);
    T.check(new Set(cards).size === cards.length, 'Every card should appear only once.');

    const frames = [];
    const ones = T.range(n).map(i => i + 1);    // the picture of 1..n (not in the code)
    const got = new Set();
    function pic(hl) {
      const cls = {};
      ones.forEach((value, i) => { if (got.has(value)) cls[i] = 'ok'; });
      if (hl != null) cls[hl - 1] = 'cur';
      return { label: '1 to n (picture only)', values: [...ones], cls };
    }

    const full = n * (n + 1) / 2;
    let total = 0;
    frames.push({
      note: `If nothing were missing, the numbers 1 to ${n} would add up to <code>full</code> = ${n} &times; ${n + 1} / 2 = <b>${full}</b>. Now we add up the cards we really have into <code>total</code>.`,
      arrays: [{ label: 'cards (left)', values: [...cards] }, pic(null)],
      vars: { n, full, total }
    });

    cards.forEach((card, i) => {
      total += card;
      got.add(card);
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      frames.push({
        note: `The card shows ${card}. <code>total</code> becomes ${total - card} + ${card} = <b>${total}</b>. In the lower picture, ${card} is ticked off.`,
        arrays: [{ label: 'cards (left)', values: [...cards], cls, ptrs: { [i]: 'card' } }, pic(card)],
        vars: { n, full, card, total }
      });
    });

    const missing = full - total;
    const done = {};
    cards.forEach((_, j) => { done[j] = 'dim'; });
    const last = pic(null);
    last.cls[missing - 1] = 'ans';
    frames.push({
      note: `Every card is added. <code>full</code> &minus; <code>total</code> = ${full} &minus; ${total} = <b>${missing}</b>. The gap between the two totals is exactly the lost card, and the picture agrees: ${missing} is the only one not ticked.`,
      arrays: [{ label: 'cards (left)', values: [...cards], cls: done }, last],
      vars: { full, total, 'full - total': missing },
      done: true,
      result: String(missing)
    });
    return frames;
  }
});
