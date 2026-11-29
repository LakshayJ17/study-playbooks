TRACE.register('two-sum', {
  inputs: [
    { id: 'k', label: 'k (target)', value: '10' },
    { id: 'a', label: 'a (card numbers)', value: '4 6 5 5 6 3' }
  ],
  run(inp, T) {
    const k = T.int(inp.k, 'k');
    const a = T.ints(inp.a, 'a');
    T.check(a.length <= 12, 'Use 12 cards or fewer so the steps stay readable.');

    const frames = [];
    const seen = new Map();          // value -> how many cards to the left show it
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
      return { title: 'seen (cards to the left)', rowLabels: ['count'], colLabels: keys.map(String), cells: [keys.map(x => seen.get(x))], cls };
    }

    frames.push({
      note: `k = ${k}. We walk the cards from left to right. For each card x we ask the map seen one question: how many cards to my left show need = ${k} &minus; x? The map starts empty, and pairs = 0.`,
      arrays: [{ label: 'a (cards)', values: [...a] }],
      vars: { k, pairs: 0 }
    });

    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      const need = k - x;
      const c = seen.get(need) || 0;
      const cls = {};
      const partners = [];
      for (let j = 0; j < i; j++) {
        if (a[j] === need) { cls[j] = 'ok'; partners.push(j); } else cls[j] = 'dim';
      }
      cls[i] = 'cur';
      pairs += c;
      partners.forEach(j => found.push(`(${j}, ${i})`));

      let note = `x = ${x} at place ${i}. Its partner must show need = ${k} &minus; ${x} = <b>${need}</b>.`;
      if (need === x && c === 0) note += ` That is the same number. The map only holds cards to the left, and none of them shows ${need}, so no pair. A card never pairs with itself.`;
      else if (c === 0) note += ` The map has no ${need}, so this card makes no pair yet.`;
      else note += ` seen[${need}] = <b>${c}</b>: ${need} was seen ${c} time${c === 1 ? '' : 's'} to the left (green), so we add ${c} pair${c === 1 ? '' : 's'}. pairs = ${pairs}.`;
      frames.push({
        note,
        arrays: [{ label: 'a (cards)', values: [...a], cls, ptrs: { [i]: 'x' } }],
        table: mapTable(c ? { [need]: 'ok' } : null),
        vars: { x, need, 'seen[need]': c, pairs }
      });

      seen.set(x, (seen.get(x) || 0) + 1);
      const cls2 = {};
      for (let j = 0; j < i; j++) cls2[j] = 'dim';
      cls2[i] = 'cur';
      frames.push({
        note: `Only now we store this card: seen[${x}] becomes ${seen.get(x)}. Cards further right can pair with it.`,
        arrays: [{ label: 'a (cards)', values: [...a], cls: cls2, ptrs: { [i]: 'x' } }],
        table: mapTable({ [x]: 'cur' }),
        vars: { x, need, pairs }
      });
    }

    const done = {};
    a.forEach((_, j) => { done[j] = 'dim'; });
    frames.push({
      note: pairs
        ? `Every card has been checked once. We found <b>${pairs}</b> pair${pairs === 1 ? '' : 's'} of places: ${found.slice(0, 8).join(', ')}${found.length > 8 ? ', ...' : ''}.`
        : `Every card has been checked once. No two cards add up to ${k}, so the answer is 0.`,
      arrays: [{ label: 'a (cards)', values: [...a], cls: done }],
      table: mapTable(null),
      vars: { pairs },
      done: true,
      result: String(pairs)
    });
    return frames;
  }
});
