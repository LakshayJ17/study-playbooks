TRACE.register('word-break', {
  inputs: [
    { id: 'text', label: 'text (the long word, no spaces)', value: 'sandwich' },
    { id: 'words', label: 'words (dictionary, separated by spaces)', value: 'san sand wich' }
  ],
  run(inp, T) {
    const s = T.str(inp.text);
    T.check(s.length > 0, 'Type the long word first.');
    T.check(/^[a-z]+$/.test(s), 'Use only small letters a to z in text, with no spaces.');
    T.check(s.length <= 12, 'Use 12 letters or fewer in text so the steps stay readable.');
    const list = T.words(inp.words);
    T.check(list.length > 0, 'Type at least one dictionary word.');
    T.check(list.every(word => /^[a-z]+$/.test(word)), 'Dictionary words use only small letters a to z.');
    T.check(list.length <= 10, 'Use 10 dictionary words or fewer.');
    const words = new Set(list);

    const m = s.length;
    const letters = s.split('');
    const canCut = Array(m + 1).fill(false);
    canCut[0] = true;
    const frames = [];
    const cols = T.range(m + 1).map(String);
    const show = () => canCut.map(value => (value ? 'T' : 'F'));
    function table(cls) {
      return { title: 'can_cut[i] (T = the first i letters can be cut into words)', rowLabels: ['can_cut'], colLabels: cols, cells: [show()], cls: cls || {} };
    }

    frames.push({
      note: `The text is "${s}" and the dictionary is ${list.join(', ')}. We want to know if the text can be cut into pieces that are all dictionary words. can_cut[i] answers one question: can the first i letters of <code>text</code> be cut into dictionary words? can_cut[0] = T, because the empty start needs no words. All other cells start as F. We fill can_cut[1] to can_cut[${m}] from left to right.`,
      arrays: [{ label: 'text (letters)', values: [...letters] }],
      table: table({ '0,0': 'ok' }),
      vars: { m, i: 0 }
    });

    for (let i = 1; i <= m; i++) {
      const tries = [];
      let found = -1;
      for (let j = 0; j < i; j++) {
        if (!canCut[j]) continue;                                 // can_cut[j] is F: no clean cut ends at j
        const piece = s.slice(j, i);
        if (words.has(piece)) { tries.push(`j = ${j}: can_cut[${j}] is T and "${piece}" is a word, so yes`); found = j; break; }
        tries.push(`j = ${j}: can_cut[${j}] is T, but "${piece}" is not a word`);
      }
      if (found >= 0) canCut[i] = true;
      const cls = {};
      const tcls = { ['0,' + i]: canCut[i] ? 'cur' : 'bad' };
      if (found >= 0) {
        for (let k = 0; k < found; k++) cls[k] = 'win';
        for (let k = found; k < i; k++) cls[k] = 'ok';
        tcls['0,' + found] = 'cmp';
      } else {
        for (let k = 0; k < i; k++) cls[k] = 'dim';
      }
      const head = i === 1
        ? `i = 1: can "${s.slice(0, 1)}" be cut? Its last word starts at some position j. We only try the j where can_cut[j] is T, from left to right.`
        : `i = ${i}: can "${s.slice(0, i)}" be cut? Try each j with can_cut[j] = T as the start of the last word.`;
      const body = tries.length ? ' ' + tries.join('; ') + '.' : ' No j before it has can_cut[j] = T.';
      const tail = found >= 0
        ? (found === 0
          ? ` So can_cut[${i}] = T: "${s.slice(0, i)}" is one whole word (green). We stop at the first j that works.`
          : ` So can_cut[${i}] = T: "${s.slice(0, found)}" is cuttable (teal) and "${s.slice(found, i)}" is the last word (green).`)
        : ` Nothing works, so can_cut[${i}] stays F.`;
      frames.push({
        note: head + body + tail,
        arrays: [{ label: 'text (letters)', values: [...letters], cls, ptrs: found >= 0 ? (found === i - 1 ? { [found]: 'j' } : { [found]: 'j', [i - 1]: 'i-1' }) : { [i - 1]: 'i-1' } }],
        table: table(tcls),
        vars: { i, j: found >= 0 ? found : '-', 'can_cut[i]': canCut[i] }
      });
    }

    frames.push({
      note: canCut[m]
        ? `can_cut[${m}] = T: the whole word "${s}" can be cut into dictionary words. Print Yes.`
        : `can_cut[${m}] = F: there is no way to cut the whole word "${s}" into dictionary words. Print No.`,
      arrays: [{ label: 'text (letters)', values: [...letters] }],
      table: table({ ['0,' + m]: canCut[m] ? 'ans' : 'bad' }),
      vars: { 'can_cut[m]': canCut[m] },
      done: true,
      result: canCut[m] ? 'Yes' : 'No'
    });
    return frames;
  }
});
