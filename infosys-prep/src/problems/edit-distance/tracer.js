TRACE.register('edit-distance', {
  inputs: [
    { id: 'source', label: 'source (the word we start from; the rows)', value: 'kitten' },
    { id: 'target', label: 'target (the word we must make; the columns)', value: 'sitting' }
  ],
  run(inp, T) {
    const source = T.str(inp.source), target = T.str(inp.target);
    T.check(source.length > 0 && target.length > 0, 'Type both words.');
    T.check(!/\s/.test(source) && !/\s/.test(target), 'Use words without spaces.');
    T.check(source.length <= 7 && target.length <= 7, 'Keep each word at 7 letters or fewer so the table fits and the steps stay readable.');

    const m = source.length, n = target.length;
    const edits = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    const filled = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false));
    for (let i = 0; i <= m; i++) { edits[i][0] = i; filled[i][0] = true; }
    for (let j = 0; j <= n; j++) { edits[0][j] = j; filled[0][j] = true; }
    const frames = [];
    const rowLabels = ['∅', ...source.split('').map((letter, i) => `${i + 1}:${letter}`)];
    const colLabels = ['∅', ...target.split('').map((letter, j) => `${j + 1}:${letter}`)];

    function table(cls) {
      return {
        title: 'edits[i][j] = fewest edits to turn the first i letters of source into the first j letters of target',
        rowLabels,
        colLabels,
        cells: edits.map((row, i) => row.map((count, j) => (filled[i][j] ? count : ''))),
        cls: cls || {}
      };
    }

    frames.push({
      note: `We turn "${source}" into "${target}" with the fewest edits: insert, delete or replace one letter. edits[i][j] = the fewest edits to turn the first i letters of "${source}" into the first j letters of "${target}". Row 0: making j letters from the empty word (∅) needs j inserts. Column 0: turning i letters into the empty word needs i deletes. Now we fill the rest row by row.`,
      table: table(),
      vars: { m, n }
    });

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cls = {};
        let note;
        let extra = {};
        if (source[i - 1] === target[j - 1]) {
          edits[i][j] = edits[i - 1][j - 1];
          cls[`${i - 1},${j - 1}`] = 'cmp';
          note = `Row ${i}, column ${j}: "${source.slice(0, i)}" into "${target.slice(0, j)}". The last letters, '${source[i - 1]}' (source[${i - 1}]) and '${target[j - 1]}' (target[${j - 1}]), are the same, so they need no edit. Copy the diagonal cell: edits[${i}][${j}] = edits[${i - 1}][${j - 1}] = ${edits[i][j]}.`;
        } else {
          const replace = edits[i - 1][j - 1], remove = edits[i - 1][j], insert = edits[i][j - 1];
          const best = Math.min(replace, remove, insert);
          edits[i][j] = 1 + best;
          cls[`${i - 1},${j - 1}`] = 'cmp';
          cls[`${i - 1},${j}`] = 'cmp';
          cls[`${i},${j - 1}`] = 'cmp';
          const pick = best === replace ? `replace '${source[i - 1]}' with '${target[j - 1]}'` : best === remove ? `delete '${source[i - 1]}'` : `insert '${target[j - 1]}'`;
          note = `Row ${i}, column ${j}: "${source.slice(0, i)}" into "${target.slice(0, j)}". The last letters, '${source[i - 1]}' and '${target[j - 1]}', differ, so we pay 1 edit plus the cheapest of three outlined cells. Replace: the diagonal cell, ${replace}. Delete '${source[i - 1]}': the cell above, ${remove}. Insert '${target[j - 1]}': the cell to the left, ${insert}. The cheapest is to ${pick}, so edits[${i}][${j}] = 1 + ${best} = ${edits[i][j]}.`;
          extra = { replace, delete: remove, insert };
        }
        filled[i][j] = true;
        cls[`${i},${j}`] = 'cur';
        frames.push({ note, table: table(cls), vars: Object.assign({ i, j }, extra, { 'edits[i][j]': edits[i][j] }) });
      }
    }

    // walk back from the bottom-right corner to recover one cheapest list of edits
    const cls = {};
    const ops = [];        // filled from the end of the words towards the start
    let i = m, j = n;
    cls['0,0'] = 'win';
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && source[i - 1] === target[j - 1] && edits[i][j] === edits[i - 1][j - 1]) {
        cls[`${i},${j}`] = 'win'; ops.push({ t: 'keep', ch: source[i - 1] }); i--; j--;
      } else if (i > 0 && j > 0 && edits[i][j] === edits[i - 1][j - 1] + 1) {
        cls[`${i},${j}`] = 'ans'; ops.push({ t: 'replace', from: source[i - 1], ch: target[j - 1] }); i--; j--;
      } else if (i > 0 && edits[i][j] === edits[i - 1][j] + 1) {
        cls[`${i},${j}`] = 'ans'; ops.push({ t: 'delete', ch: source[i - 1] }); i--;
      } else {
        cls[`${i},${j}`] = 'ans'; ops.push({ t: 'insert', ch: target[j - 1] }); j--;
      }
    }
    ops.reverse();

    // apply the edits from left to right and record each new word
    let word = source.split('');
    let spot = 0;      // where the next letter sits in the word being changed
    const words = [source];
    const said = [];
    for (const op of ops) {
      if (op.t === 'keep') { spot++; continue; }
      if (op.t === 'replace') { word[spot] = op.ch; spot++; said.push(`replace '${op.from}' with '${op.ch}'`); }
      else if (op.t === 'delete') { word.splice(spot, 1); said.push(`delete '${op.ch}'`); }
      else { word.splice(spot, 0, op.ch); spot++; said.push(`insert '${op.ch}'`); }
      words.push(word.join(''));
    }

    const answer = edits[m][n];
    frames.push({
      note: `The bottom-right cell holds the answer for the whole words: <b>${answer}</b>. Walking back from it (teal path; green marks a cell where an edit happens) gives one cheapest plan: ${said.length ? said.join(', then ') : 'no edits at all, because the words are already equal'}.`,
      table: table(cls),
      arrays: [{ label: 'the word after each edit', values: words, cls: { [words.length - 1]: 'ans' }, idx: false }],
      vars: { 'edits[m][n]': answer },
      done: true,
      result: String(answer)
    });
    return frames;
  }
});
