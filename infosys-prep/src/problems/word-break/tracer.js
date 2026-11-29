TRACE.register('word-break', {
  inputs: [
    { id: 's', label: 's (the long word)', value: 'sandwich' },
    { id: 'words', label: 'words (dictionary, separated by spaces)', value: 'san sand wich' }
  ],
  run(inp, T) {
    const s = T.str(inp.s);
    T.check(s.length > 0, 'Type the long word s first.');
    T.check(/^[a-z]+$/.test(s), 'Use only small letters a to z in s, with no spaces.');
    T.check(s.length <= 12, 'Use 12 letters or fewer in s so the steps stay readable.');
    const list = T.words(inp.words);
    T.check(list.length > 0, 'Type at least one dictionary word.');
    T.check(list.every(w => /^[a-z]+$/.test(w)), 'Dictionary words use only small letters a to z.');
    T.check(list.length <= 10, 'Use 10 dictionary words or fewer.');
    const words = new Set(list);

    const m = s.length;
    const letters = s.split('');
    const dp = Array(m + 1).fill(false);
    dp[0] = true;
    const frames = [];
    const cols = T.range(m + 1).map(String);
    const show = () => dp.map(v => (v ? 'T' : 'F'));
    function table(cls) {
      return { title: 'dp[i] (T = the first i letters can be cut)', rowLabels: ['dp'], colLabels: cols, cells: [show()], cls: cls || {} };
    }

    frames.push({
      note: `dp[i] answers one question: can the first i letters of <code>s</code> be cut into dictionary words? dp[0] = T, because the empty start needs no words. All other cells start as F. We fill dp[1] to dp[${m}] from left to right.`,
      arrays: [{ label: 's (letters)', values: [...letters] }],
      table: table({ '0,0': 'ok' }),
      vars: { m, i: 0 }
    });

    for (let i = 1; i <= m; i++) {
      const tries = [];
      let found = -1;
      for (let j = 0; j < i; j++) {
        if (!dp[j]) continue;                                     // dp[j] is F: no clean cut ends at j
        const piece = s.slice(j, i);
        if (words.has(piece)) { tries.push(`j = ${j}: dp[${j}] is T and "${piece}" is a word, so yes`); found = j; break; }
        tries.push(`j = ${j}: dp[${j}] is T, but "${piece}" is not a word`);
      }
      if (found >= 0) dp[i] = true;
      const cls = {};
      const tcls = { ['0,' + i]: dp[i] ? 'cur' : 'bad' };
      if (found >= 0) {
        for (let k = 0; k < found; k++) cls[k] = 'win';
        for (let k = found; k < i; k++) cls[k] = 'ok';
        tcls['0,' + found] = 'cmp';
      } else {
        for (let k = 0; k < i; k++) cls[k] = 'dim';
      }
      const head = i === 1
        ? `i = 1: can "${s.slice(0, 1)}" be cut? Its last word starts at some place j. We only try the j where dp[j] is T, from left to right.`
        : `i = ${i}: can "${s.slice(0, i)}" be cut? Try each j with dp[j] = T as the start of the last word.`;
      const body = tries.length ? ' ' + tries.join('; ') + '.' : ' No j before it has dp[j] = T.';
      const tail = found >= 0
        ? (found === 0
          ? ` So dp[${i}] = T: "${s.slice(0, i)}" is one whole word (green). We stop at the first j that works.`
          : ` So dp[${i}] = T: "${s.slice(0, found)}" is cuttable (teal) and "${s.slice(found, i)}" is the last word (green).`)
        : ` Nothing works, so dp[${i}] stays F.`;
      frames.push({
        note: head + body + tail,
        arrays: [{ label: 's (letters)', values: [...letters], cls, ptrs: found >= 0 ? (found === i - 1 ? { [found]: 'j' } : { [found]: 'j', [i - 1]: 'i-1' }) : { [i - 1]: 'i-1' } }],
        table: table(tcls),
        vars: { i, j: found >= 0 ? found : '-', 'dp[i]': dp[i] }
      });
    }

    frames.push({
      note: dp[m]
        ? `dp[${m}] = T: the whole word "${s}" can be cut into dictionary words. Print Yes.`
        : `dp[${m}] = F: there is no way to cut the whole word "${s}" into dictionary words. Print No.`,
      arrays: [{ label: 's (letters)', values: [...letters] }],
      table: table({ ['0,' + m]: dp[m] ? 'ans' : 'bad' }),
      vars: { 'dp[m]': dp[m] },
      done: true,
      result: dp[m] ? 'Yes' : 'No'
    });
    return frames;
  }
});
