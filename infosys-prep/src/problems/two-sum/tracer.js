TRACE.register('two-sum', {
  inputs: [
    { id: 'target', label: 'target', value: '10' },
    { id: 'cards', label: 'cards (the number on each card)', value: '4 6 5 5 6 3' }
  ],
  run(inp, T) {
    const target = T.int(inp.target, 'target');
    const cards = T.ints(inp.cards, 'cards');
    T.check(cards.length <= 12, 'Use 12 cards or fewer so the steps stay readable.');

    const frames = [];
    const seen = new Map();          // value -> how many cards showing it we have already passed
    const found = [];                // pairs of positions, for the final message
    let pairs = 0;

    function mapTable(hl) {
      const keys = [...seen.keys()];
      if (!keys.length) return null;   // nothing stored yet: no table
      const cls = {};
      for (const [key, c] of Object.entries(hl || {})) {
        const j = keys.indexOf(Number(key));
        if (j >= 0) cls['0,' + j] = c;
      }
      return { title: 'seen: for each value, how many earlier cards show it', rowLabels: ['count'], colLabels: keys.map(String), cells: [keys.map(v => seen.get(v))], cls };
    }

    frames.push({
      note: `The cards show ${cards.join(', ')}. We want to count the pairs of cards that add up to target = ${target}. A card's <b>partner</b> is the value that completes it: ${target} &minus; the card. We walk the cards from left to right and, at each card, ask: how many earlier cards show my partner? The map <b>seen</b> (for each value: how many earlier cards showed it) answers that in one lookup. It starts empty, and pairs = 0.`,
      arrays: [{ label: 'cards', values: [...cards] }],
      vars: { target, pairs: 0 }
    });

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const partner = target - card;
      const count = seen.get(partner) || 0;
      const cls = {};
      const partners = [];
      for (let j = 0; j < i; j++) {
        if (cards[j] === partner) { cls[j] = 'ok'; partners.push(j); } else cls[j] = 'dim';
      }
      cls[i] = 'cur';
      pairs += count;
      partners.forEach(j => found.push(`(${j}, ${i})`));

      let note = `Position ${i} shows <b>${card}</b>. Its partner must show ${target} &minus; ${card} = <b>${partner}</b>.`;
      if (partner === card && count === 0) note += ` That is the same value. seen only holds earlier cards, and none of them shows ${partner}, so there is no pair. A card never pairs with itself.`;
      else if (count === 0) note += ` No earlier card shows ${partner} (seen has no ${partner}), so this card makes no pair yet.`;
      else note += ` seen[${partner}] = <b>${count}</b>: ${count} earlier card${count === 1 ? '' : 's'} (green) show${count === 1 ? 's' : ''} ${partner}, so we add ${count} pair${count === 1 ? '' : 's'}. pairs = ${pairs}.`;
      frames.push({
        note,
        arrays: [{ label: 'cards', values: [...cards], cls, ptrs: { [i]: 'card' } }],
        table: mapTable(count ? { [partner]: 'ok' } : null),
        vars: { card, partner, 'seen[partner]': count, pairs }
      });

      seen.set(card, (seen.get(card) || 0) + 1);
      const cls2 = {};
      for (let j = 0; j < i; j++) cls2[j] = 'dim';
      cls2[i] = 'cur';
      frames.push({
        note: `Only now we add this card to seen: seen[${card}] becomes ${seen.get(card)}. Cards further right can now pair with it.`,
        arrays: [{ label: 'cards', values: [...cards], cls: cls2, ptrs: { [i]: 'card' } }],
        table: mapTable({ [card]: 'cur' }),
        vars: { card, partner, pairs }
      });
    }

    const done = {};
    cards.forEach((_, j) => { done[j] = 'dim'; });
    frames.push({
      note: pairs
        ? `Every card has been checked once. We found <b>${pairs}</b> pair${pairs === 1 ? '' : 's'} of positions: ${found.slice(0, 8).join(', ')}${found.length > 8 ? ', ...' : ''}.`
        : `Every card has been checked once. No two cards add up to ${target}, so the answer is 0.`,
      arrays: [{ label: 'cards', values: [...cards], cls: done }],
      table: mapTable(null),
      vars: { pairs },
      done: true,
      result: String(pairs)
    });
    return frames;
  }
});
