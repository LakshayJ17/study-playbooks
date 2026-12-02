TRACE.register('group-anagrams', {
  inputs: [
    { id: 'words', label: 'words (separated by spaces)', value: 'eat tea tan ate nat bat' }
  ],
  run(inp, T) {
    const words = T.words(inp.words);
    T.check(words.length > 0, 'Type at least one word.');
    T.check(words.length <= 10, 'Use 10 words or fewer so the steps stay readable.');
    T.check(words.every(word => /^[a-z]+$/.test(word) && word.length <= 8), 'Use lowercase words of at most 8 letters.');
    const frames = [];
    const groups = new Map();   // key -> words, in the order keys were first added

    function table(mark) {
      const keys = [...groups.keys()];
      if (!keys.length) return null;
      const width = Math.max(...keys.map(key => groups.get(key).length));
      const cls = {};
      if (mark != null) {
        const row = keys.indexOf(mark);
        cls[row + ',' + (groups.get(mark).length - 1)] = 'cur';
      }
      return {
        title: 'groups: key → the words with that key',
        rowLabels: keys,
        colLabels: T.range(width).map(String),
        cells: keys.map(key => { const row = [...groups.get(key)]; while (row.length < width) row.push(''); return row; }),
        cls
      };
    }

    frames.push({
      note: 'For each word we build its <b>key</b>: the same letters in alphabetical order. Anagrams use the same letters, so they get the same key. The map <b>groups</b> holds, for each key, the list of words with that key. It starts empty.',
      arrays: [{ label: 'words', values: [...words] }],
      vars: { groups: '(empty)' }
    });

    words.forEach((word, i) => {
      const key = word.split('').sort().join('');
      const isNew = !groups.has(key);
      if (isNew) groups.set(key, []);
      groups.get(key).push(word);
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      frames.push({
        note: `Position ${i} shows "${word}". Its letters in alphabetical order read <b>${key}</b>, so key = "${key}". ` +
          (isNew ? `No group has this key yet, so "${word}" starts a new group. New groups go at the end, so groups stay in the order they started.`
                 : `The group "${key}" already exists, so "${word}" joins it. The group is now: ${groups.get(key).join(', ')}.`),
        arrays: [{ label: 'words', values: [...words], cls, ptrs: { [i]: 'word' } }],
        table: table(key),
        vars: { word, key, 'groups so far': groups.size }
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
