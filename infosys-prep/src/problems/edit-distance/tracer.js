TRACE.register('edit-distance', {
  inputs: [
    { id: 'a', label: 'a (the typed word, rows)', value: 'kitten' },
    { id: 'b', label: 'b (the target word, columns)', value: 'sitting' }
  ],
  run(inp, T) {
    const a = T.str(inp.a), b = T.str(inp.b);
    T.check(a.length > 0 && b.length > 0, 'Type both words.');
    T.check(!/\s/.test(a) && !/\s/.test(b), 'Use words without spaces.');
    T.check(a.length <= 7 && b.length <= 7, 'Keep each word at 7 letters or fewer so the table fits and the steps stay readable.');

    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    const filled = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false));
    for (let i = 0; i <= m; i++) { dp[i][0] = i; filled[i][0] = true; }
    for (let j = 0; j <= n; j++) { dp[0][j] = j; filled[0][j] = true; }
    const frames = [];
    const rowLabels = ['∅', ...a.split('').map((c, i) => `${i + 1}:${c}`)];
    const colLabels = ['∅', ...b.split('').map((c, j) => `${j + 1}:${c}`)];

    function table(cls) {
      return {
        title: 'dp[i][j] = edits to turn the first i letters of a into the first j letters of b',
        rowLabels,
        colLabels,
        cells: dp.map((row, i) => row.map((v, j) => (filled[i][j] ? v : ''))),
        cls: cls || {}
      };
    }

    frames.push({
      note: `Rows are the first i letters of "${a}", columns are the first j letters of "${b}". Row 0: making j letters from an empty word needs j inserts. Column 0: turning i letters into an empty word needs i deletes. Now fill the rest row by row.`,
      table: table(),
      vars: { m, n }
    });

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cls = {};
        let note;
        let extra = {};
        if (a[i - 1] === b[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1];
          cls[`${i - 1},${j - 1}`] = 'cmp';
          note = `a[${i - 1}] = '${a[i - 1]}' and b[${j - 1}] = '${b[j - 1]}' are the same letter, so they need no edit. Copy the diagonal: dp[${i}][${j}] = dp[${i - 1}][${j - 1}] = ${dp[i][j]}.`;
        } else {
          const rep = dp[i - 1][j - 1], del = dp[i - 1][j], ins = dp[i][j - 1];
          const best = Math.min(rep, del, ins);
          dp[i][j] = 1 + best;
          cls[`${i - 1},${j - 1}`] = 'cmp';
          cls[`${i - 1},${j}`] = 'cmp';
          cls[`${i},${j - 1}`] = 'cmp';
          const pick = best === rep ? `replace '${a[i - 1]}' with '${b[j - 1]}'` : best === del ? `delete '${a[i - 1]}'` : `insert '${b[j - 1]}'`;
          note = `a[${i - 1}] = '${a[i - 1]}' and b[${j - 1}] = '${b[j - 1]}' differ. replace = diagonal = ${rep}. delete (drop '${a[i - 1]}') = up = ${del}. insert (add '${b[j - 1]}') = left = ${ins}. The cheapest is to ${pick}, so dp[${i}][${j}] = 1 + ${best} = ${dp[i][j]}.`;
          extra = { replace: rep, delete: del, insert: ins };
        }
        filled[i][j] = true;
        cls[`${i},${j}`] = 'cur';
        frames.push({ note, table: table(cls), vars: Object.assign({ i, j }, extra, { 'dp[i][j]': dp[i][j] }) });
      }
    }

    // walk back from the bottom-right corner to recover one cheapest list of edits
    const cls = {};
    const ops = [];        // filled from the end of the words towards the start
    let i = m, j = n;
    cls['0,0'] = 'win';
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && a[i - 1] === b[j - 1] && dp[i][j] === dp[i - 1][j - 1]) {
        cls[`${i},${j}`] = 'win'; ops.push({ t: 'keep', ch: a[i - 1] }); i--; j--;
      } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
        cls[`${i},${j}`] = 'ans'; ops.push({ t: 'replace', from: a[i - 1], ch: b[j - 1] }); i--; j--;
      } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
        cls[`${i},${j}`] = 'ans'; ops.push({ t: 'delete', ch: a[i - 1] }); i--;
      } else {
        cls[`${i},${j}`] = 'ans'; ops.push({ t: 'insert', ch: b[j - 1] }); j--;
      }
    }
    ops.reverse();

    // apply the edits from left to right and record each new word
    let word = a.split('');
    let p = 0;
    const words = [a];
    const said = [];
    for (const op of ops) {
      if (op.t === 'keep') { p++; continue; }
      if (op.t === 'replace') { word[p] = op.ch; p++; said.push(`replace '${op.from}' with '${op.ch}'`); }
      else if (op.t === 'delete') { word.splice(p, 1); said.push(`delete '${op.ch}'`); }
      else { word.splice(p, 0, op.ch); p++; said.push(`insert '${op.ch}'`); }
      words.push(word.join(''));
    }

    const ans = dp[m][n];
    frames.push({
      note: `The bottom-right cell holds the answer: <b>${ans}</b>. Walking back from it (teal path, green = a cell where an edit happens) gives one cheapest plan: ${said.length ? said.join(', then ') : 'no edits at all, the words are already equal'}.`,
      table: table(cls),
      arrays: [{ label: 'the word after each edit', values: words, cls: { [words.length - 1]: 'ans' }, idx: false }],
      vars: { 'dp[m][n]': ans },
      done: true,
      result: String(ans)
    });
    return frames;
  }
});
