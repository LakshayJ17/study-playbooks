TRACE.register('n-queens', {
  inputs: [
    { id: 'n', label: 'n (board size)', value: '4' }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'Board size N');
    T.check(n >= 1 && n <= 5, 'Use N from 1 to 5. The search grows very fast, so bigger boards would need hundreds of steps.');

    const frames = [];
    const cols = Array(n).fill(0);
    const sums = Array(2 * n - 1).fill(0);
    const diffs = Array(2 * n - 1).fill(0);
    const queenAt = Array(n).fill(-1);   // queenAt[r] = column of the queen in row r, or -1
    let ways = 0;
    let firstWay = null;                 // the first complete board, shown again at the end
    const rowLabels = T.range(n).map(r => `row = ${r}`);
    const colLabels = T.range(n).map(c => `c = ${c}`);

    const attacked = (r, c) => cols[c] === 1 || sums[r + c] === 1 || diffs[r - c + n - 1] === 1;
    const why = (r, c) => (cols[c] ? `c = ${c}: cols[${c}] is taken` :
      sums[r + c] ? `c = ${c}: sums[${r + c}] is taken (a / diagonal)` :
        `c = ${c}: diffs[${r - c + n - 1}] is taken (a \\ diagonal)`);

    // the board: Q = queen, x = attacked square in a row that is still empty
    function board(extra, lastRow) {
      const cells = [], cls = Object.assign({}, extra || {});
      for (let r = 0; r < n; r++) {
        const row = [];
        for (let c = 0; c < n; c++) {
          if (queenAt[r] === c) {
            row.push('Q');
            if (!cls[`${r},${c}`]) cls[`${r},${c}`] = 'ok';
          } else if (r > lastRow && attacked(r, c)) {
            row.push('×');
            if (!cls[`${r},${c}`]) cls[`${r},${c}`] = 'dim';
          } else row.push('');
        }
        cells.push(row);
      }
      return { title: 'board (Q = queen, × = attacked)', rowLabels, colLabels, cells, cls };
    }
    // the three arrays, shown as the list of taken positions in each (shorter to read than 0s and 1s)
    function taken(extra) {
      const list = arr => { const t = arr.map((v, k) => (v ? k : -1)).filter(k => k >= 0); return t.length ? t : '-'; };
      return Object.assign({}, extra, { 'cols (taken)': list(cols), 'sums (taken)': list(sums), 'diffs (taken)': list(diffs) });
    }

    frames.push({
      note: `We fill the ${n} × ${n} board one row at a time, from the top. Each row gets exactly one queen. A square is safe only if its column, its / diagonal and its \\ diagonal are all free. Under the board, three lists show which columns (cols[c]), / diagonals (sums[row + c]) and \\ diagonals (diffs[row - c + ${n - 1}]) are taken.`,
      table: board({}, -1),
      vars: taken({ row: 0, 'ways (total so far)': 0 })
    });

    // returns why it came back: 'full' (a complete board) or 'stuck'
    function place(row) {
      if (row === n) {
        ways++;
        if (!firstWay) firstWay = [...queenAt];
        const cls = {};
        for (let r = 0; r < n; r++) cls[`${r},${queenAt[r]}`] = 'ans';
        frames.push({
          note: `row = ${n} = n: all ${n} rows have a queen, and no two attack each other. place(${n}) returns 1. That is way number <b>${ways}</b>. Now we go back and look for more.`,
          table: board(cls, n - 1),
          vars: taken({ row, 'ways (total so far)': ways })
        });
        return 'full';
      }
      let skipped = [];
      for (let c = 0; c < n; c++) {
        if (attacked(row, c)) { skipped.push(why(row, c)); continue; }
        // choose
        cols[c] = 1; sums[row + c] = 1; diffs[row - c + n - 1] = 1; queenAt[row] = c;
        frames.push({
          note: `row = ${row}. ${skipped.length ? 'Skip ' + skipped.join('; ') + '. ' : ''}c = ${c} is safe, so we place a queen at (${row}, ${c}) and mark cols[${c}], sums[${row + c}] and diffs[${row - c + n - 1}] as taken. Then we call place(${row + 1}).`,
          table: board({ [`${row},${c}`]: 'cur' }, row),
          vars: taken({ row, c, 'ways (total so far)': ways })
        });
        // explore
        const back = place(row + 1);
        // un-choose (show the board just before the queen is lifted)
        let note;
        const cls = { [`${row},${c}`]: 'cmp' };
        if (back === 'full') {
          note = `Back in row ${row}. Undo: lift the queen from (${row}, ${c}) and clear its three marks, so we can try the next column.`;
        } else {
          const dead = T.range(n).every(k => attacked(row + 1, k));
          if (dead) for (let k = 0; k < n; k++) cls[`${row + 1},${k}`] = 'bad';
          note = dead
            ? `Dead end: every square in row ${row + 1} is attacked. The queen at (${row}, ${c}) leads nowhere, so go back to row ${row}: lift it and clear its three marks.`
            : `Row ${row + 1} has no safe square left to try. Everything that starts with the queen at (${row}, ${c}) is done, so go back to row ${row}: lift it and clear its three marks.`;
        }
        frames.push({ note, table: board(cls, row), vars: taken({ row, c, 'ways (total so far)': ways }) });
        cols[c] = 0; sums[row + c] = 0; diffs[row - c + n - 1] = 0; queenAt[row] = -1;
        skipped = [];
      }
      return 'stuck';
    }
    place(0);

    frames.push({
      note: `Row 0 has tried every column, so the search is over and place(0) returns ${ways}. ${ways === 0 ? `No board works: ${n} queens cannot fit on a ${n} × ${n} board, so the answer is 0.` : `We found <b>${ways}</b> way${ways === 1 ? '' : 's'} to place ${n} queens. The board shows the first one again.`}`,
      table: firstWay ? {
        title: 'the first way we found',
        rowLabels, colLabels,
        cells: T.range(n).map(r => T.range(n).map(c => (firstWay[r] === c ? 'Q' : ''))),
        cls: Object.fromEntries(T.range(n).map(r => [`${r},${firstWay[r]}`, 'ans']))
      } : board({}, -1),
      vars: { 'place(0) returns': ways },
      done: true,
      result: String(ways)
    });
    return frames;
  }
});
