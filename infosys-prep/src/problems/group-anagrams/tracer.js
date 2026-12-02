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
        title: 'groups: for each key, the words with that key',
        rowLabels: keys,
        colLabels: T.range(width).map(String),
        cells: keys.map(key => { const row = [...groups.get(key)]; while (row.length < width) row.push(''); return row; }),
        cls
      };
    }

    frames.push({
      note: `We have ${words.length} word${words.length === 1 ? '' : 's'}: ${words.join(', ')}. We want to put words that use the same letters, the same number of times (anagrams), into one group. For each word we build its <b>key</b>: its letters in alphabetical order. Anagrams always get the same key. The map <b>groups</b> holds, for each key, the list of words with that key. It starts empty.`,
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
        note: `Word ${i + 1} is "${word}". Its letters in alphabetical order read <b>${key}</b>, so its key is "${key}". ` +
          (isNew ? `No group has this key yet, so "${word}" starts a new group. New groups go at the end of the map, so the groups stay in the order they started.`
                 : `A group with the key "${key}" already exists, so "${word}" is an anagram of the words in it and joins it. That group is now: ${groups.get(key).join(', ')}.`),
        arrays: [{ label: 'words', values: [...words], cls, ptrs: { [i]: 'word' } }],
        table: table(key),
        vars: { word, key, 'groups so far': groups.size }
      });
    });

    const lines = [...groups.values()].map(g => g.join(' '));
    frames.push({
      note: `Every word now has a group. We print one group per line, in the order the groups started: ${lines.map(l => '<b>' + l + '</b>').join(', then ')}.`,
      arrays: [{ label: 'words', values: [...words], cls: Object.fromEntries(words.map((_, j) => [j, 'dim'])) }],
      table: table(null),
      vars: { groups: groups.size },
      done: true,
      result: lines.join(' / ')
    });
    return frames;
  }
});
