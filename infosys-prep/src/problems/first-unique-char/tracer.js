TRACE.register('first-unique-char', {
  inputs: [
    { id: 'word', label: 'word (one word, no spaces)', value: 'programming' }
  ],
  run(inp, T) {
    const word = T.str(inp.word);
    T.check(word.length > 0, 'Type a word first.');
    T.check(!/\s/.test(word), 'Use one word without spaces.');
    T.check(word.length <= 14, 'Use 14 characters or fewer so the steps stay readable.');

    const chars = word.split('');
    const frames = [];
    const count = {};
    const keys = [];

    function table(hl) {
      return {
        title: 'count',
        rowLabels: ['count'],
        colLabels: [...keys],
        cells: [keys.map(key => count[key])],
        cls: hl != null ? { ['0,' + keys.indexOf(hl)]: 'cur' } : {}
      };
    }

    frames.push({
      note: `We want the first character of "${word}", reading from the left, that appears exactly once in the whole word. We cannot decide while reading, because a letter may come back later. So pass 1 walks the word once and adds 1 to <code>count[letter]</code> for every character: how many times it appears.`,
      arrays: [{ label: 'word', values: [...chars] }],
      vars: {}
    });

    chars.forEach((letter, i) => {
      if (!(letter in count)) { count[letter] = 0; keys.push(letter); }
      count[letter]++;
      const marks = {};
      for (let k = 0; k < i; k++) marks[k] = 'dim';
      marks[i] = 'cur';
      frames.push({
        note: `Pass 1, position ${i}: the letter is '${letter}'. <code>count['${letter}']</code> goes up to ${count[letter]}${count[letter] > 1 ? `, so '${letter}' repeats` : ''}.`,
        arrays: [{ label: 'word', values: [...chars], cls: marks, ptrs: { [i]: 'i' } }],
        table: table(letter),
        vars: { letter, 'count[letter]': count[letter] }
      });
    });

    frames.push({
      note: 'Pass 1 is done. Now <code>count</code> knows how often every character appears in the whole word. Pass 2: walk the word again from the left, in word order, and stop at the first letter whose count is 1.',
      arrays: [{ label: 'word', values: [...chars] }],
      table: table(null),
      vars: {}
    });

    for (let i = 0; i < chars.length; i++) {
      const letter = chars[i];
      const marks = {};
      for (let k = 0; k < i; k++) marks[k] = 'bad';
      if (count[letter] === 1) {
        marks[i] = 'ans';
        frames.push({
          note: `Pass 2, position ${i}: the letter is '${letter}', and <code>count['${letter}']</code> is 1. It appears exactly once, and every letter before it repeats, so print ${letter} and stop.`,
          arrays: [{ label: 'word', values: [...chars], cls: marks, ptrs: { [i]: 'i' } }],
          table: table(letter),
          vars: { letter, 'count[letter]': count[letter] },
          done: true,
          result: letter
        });
        return frames;
      }
      marks[i] = 'cur';
      frames.push({
        note: `Pass 2, position ${i}: the letter is '${letter}', and <code>count['${letter}']</code> is ${count[letter]}, so it repeats. It cannot be the answer: move on.`,
        arrays: [{ label: 'word', values: [...chars], cls: marks, ptrs: { [i]: 'i' } }],
        table: table(letter),
        vars: { letter, 'count[letter]': count[letter] }
      });
    }

    frames.push({
      note: 'Pass 2 reached the end: every character repeats, so no letter fits. Print -1.',
      arrays: [{ label: 'word', values: [...chars], cls: Object.fromEntries(chars.map((_, k) => [k, 'bad'])) }],
      table: table(null),
      done: true,
      result: '-1'
    });
    return frames;
  }
});
