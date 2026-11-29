TRACE.register('first-unique-char', {
  inputs: [
    { id: 's', label: 's (word)', value: 'programming' }
  ],
  run(inp, T) {
    const s = T.str(inp.s);
    T.check(s.length > 0, 'Type a word first.');
    T.check(!/\s/.test(s), 'Use one word without spaces.');
    T.check(s.length <= 14, 'Use 14 characters or fewer so the steps stay readable.');

    const chars = s.split('');
    const frames = [];
    const count = {};
    const keys = [];

    function table(hl) {
      return {
        title: 'count',
        rowLabels: ['count'],
        colLabels: [...keys],
        cells: [keys.map(k => count[k])],
        cls: hl != null ? { ['0,' + keys.indexOf(hl)]: 'cur' } : {}
      };
    }

    frames.push({
      note: 'Pass 1: we walk the word <code>s</code> once and add 1 to <code>count[ch]</code> for every character <code>ch</code>.',
      arrays: [{ label: 's (word)', values: [...chars] }],
      vars: {}
    });

    chars.forEach((ch, i) => {
      if (!(ch in count)) { count[ch] = 0; keys.push(ch); }
      count[ch]++;
      const c = {};
      for (let k = 0; k < i; k++) c[k] = 'dim';
      c[i] = 'cur';
      frames.push({
        note: `Pass 1: <code>ch</code> = '${ch}'. <code>count['${ch}']</code> goes up to ${count[ch]}.`,
        arrays: [{ label: 's (word)', values: [...chars], cls: c, ptrs: { [i]: 'ch' } }],
        table: table(ch),
        vars: { ch, 'count[ch]': count[ch] }
      });
    });

    frames.push({
      note: 'Pass 1 is done. Now <code>count</code> knows how often every character appears. Pass 2: walk <code>s</code> again from the left and stop at the first <code>ch</code> with <code>count[ch]</code> = 1.',
      arrays: [{ label: 's (word)', values: [...chars] }],
      table: table(null),
      vars: {}
    });

    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const c = {};
      for (let k = 0; k < i; k++) c[k] = 'bad';
      if (count[ch] === 1) {
        c[i] = 'ans';
        frames.push({
          note: `Pass 2: <code>ch</code> = '${ch}' and <code>count['${ch}']</code> is 1. It is the first character that does not repeat, so print ${ch} and stop.`,
          arrays: [{ label: 's (word)', values: [...chars], cls: c, ptrs: { [i]: 'ch' } }],
          table: table(ch),
          vars: { ch, 'count[ch]': count[ch] },
          done: true,
          result: ch
        });
        return frames;
      }
      c[i] = 'cur';
      frames.push({
        note: `Pass 2: <code>ch</code> = '${ch}' and <code>count['${ch}']</code> is ${count[ch]}, so it repeats. Move on.`,
        arrays: [{ label: 's (word)', values: [...chars], cls: c, ptrs: { [i]: 'ch' } }],
        table: table(ch),
        vars: { ch, 'count[ch]': count[ch] }
      });
    }

    frames.push({
      note: 'Every character repeats, so there is no answer. Print -1.',
      arrays: [{ label: 's (word)', values: [...chars], cls: Object.fromEntries(chars.map((_, k) => [k, 'bad'])) }],
      table: table(null),
      done: true,
      result: '-1'
    });
    return frames;
  }
});
