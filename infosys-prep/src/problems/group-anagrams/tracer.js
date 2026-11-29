TRACE.register('group-anagrams', {
  inputs: [
    { id: 'words', label: 'words (separated by spaces)', value: 'eat tea tan ate nat bat' }
  ],
  run(inp, T) {
    const words = T.words(inp.words);
    T.check(words.length > 0, 'Type at least one word.');
    T.check(words.length <= 10, 'Use 10 words or fewer so the steps stay readable.');
    T.check(words.every(w => /^[a-z]+$/.test(w) && w.length <= 8), 'Use lowercase words of at most 8 letters.');
    const frames = [];
    const groups = new Map();   // key -> words, in the order keys were first added

    function table(hl) {
      const keys = [...groups.keys()];
      if (!keys.length) return null;
      const width = Math.max(...keys.map(k => groups.get(k).length));
      const cls = {};
      if (hl != null) {
        const r = keys.indexOf(hl);
        cls[r + ',' + (groups.get(hl).length - 1)] = 'cur';
      }
      return {
        title: 'groups (key -> words)',
        rowLabels: keys,
        colLabels: T.range(width).map(String),
        cells: keys.map(k => { const row = [...groups.get(k)]; while (row.length < width) row.push(''); return row; }),
        cls
      };
    }

    frames.push({
      note: 'For each word <code>w</code> we build its <code>key</code>: the same letters, sorted. Anagrams use the same letters, so they get the same key. <code>groups</code> maps each key to its list of words.',
      arrays: [{ label: 'words', values: [...words] }],
      vars: { groups: '(empty)' }
    });

    words.forEach((w, i) => {
      const key = w.split('').sort().join('');
      const isNew = !groups.has(key);
      if (isNew) groups.set(key, []);
      groups.get(key).push(w);
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      frames.push({
        note: `<code>w</code> = "${w}". Sorted, its letters read <code>key</code> = "<b>${key}</b>". ` +
          (isNew ? `No group has this key yet, so a new group starts (it goes at the end, so groups stay in first-seen order).`
                 : `The group "${key}" already exists, so "${w}" joins it: ${groups.get(key).join(', ')}.`),
        arrays: [{ label: 'words', values: [...words], cls, ptrs: { [i]: 'w' } }],
        table: table(key),
        vars: { w, key, 'groups so far': groups.size }
      });
    });

    const lines = [...groups.values()].map(g => g.join(' '));
    frames.push({
      note: `Every word has been placed. Print one group per line, in the order the groups started: ${lines.map(l => '<b>' + l + '</b>').join(' / ')}.`,
      arrays: [{ label: 'words', values: [...words], cls: Object.fromEntries(words.map((_, j) => [j, 'dim'])) }],
      table: table(null),
      vars: { groups: groups.size },
      done: true,
      result: lines.join(' / ')
    });
    return frames;
  }
});
