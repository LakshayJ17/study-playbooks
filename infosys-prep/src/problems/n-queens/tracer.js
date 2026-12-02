TRACE.register('n-queens', {
  inputs: [
    { id: 'n', label: 'n (board size)', value: '4' }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'Board size N');
    T.check(n >= 1 && n <= 5, 'Use N from 1 to 5. The search grows very fast, so bigger boards would need hundreds of steps.');

    const frames = [];
    const columnUsed = Array(n).fill(0);
    const slashUsed = Array(2 * n - 1).fill(0);
    const backslashUsed = Array(2 * n - 1).fill(0);
    const queenCol = Array(n).fill(-1);   // queenCol[row] = the column of the queen in that row, or -1
    let ways = 0;
    let firstWay = null;                 // the first complete board, shown again at the end
    const rowLabels = T.range(n).map(r => `row = ${r}`);
    const colLabels = T.range(n).map(col => `col = ${col}`);

    const attacked = (row, col) => columnUsed[col] === 1 || slashUsed[row + col] === 1 || backslashUsed[row - col + n - 1] === 1;
    const why = (row, col) => (columnUsed[col] ? `col = ${col}: its column is taken` :
      slashUsed[row + col] ? `col = ${col}: its / diagonal (row + col = ${row + col}) is taken` :
        `col = ${col}: its \\ diagonal (row &minus; col + ${n - 1} = ${row - col + n - 1}) is taken`);

    // the board: Q = queen, x = attacked square in a row that is still empty
    function board(extra, lastRow) {
      const cells = [], cls = Object.assign({}, extra || {});
      for (let row = 0; row < n; row++) {
        const line = [];
        for (let col = 0; col < n; col++) {
          if (queenCol[row] === col) {
            line.push('Q');
            if (!cls[`${row},${col}`]) cls[`${row},${col}`] = 'ok';
          } else if (row > lastRow && attacked(row, col)) {
            line.push('×');
            if (!cls[`${row},${col}`]) cls[`${row},${col}`] = 'dim';
          } else line.push('');
        }
        cells.push(line);
      }
      return { title: 'board (Q = queen, × = attacked)', rowLabels, colLabels, cells, cls };
    }
    // the three arrays, shown as the list of taken positions in each (shorter to read than 0s and 1s)
    function taken(extra) {
      const list = used => { const taken = used.map((isUsed, position) => (isUsed ? position : -1)).filter(position => position >= 0); return taken.length ? taken : '-'; };
      return Object.assign({}, extra, { 'columnUsed (taken)': list(columnUsed), 'slashUsed (taken)': list(slashUsed), 'backslashUsed (taken)': list(backslashUsed) });
    }

    frames.push({
      note: `We count the ways to put ${n} queens on a ${n} × ${n} board so that no two attack each other (a queen attacks its row, its column and both slanting lines). We fill the board one row at a time, from the top, and each row gets exactly one queen. A square is safe only if its column, its / line and its \\ line are all free. Under the board, three lists show which columns (columnUsed[col]), / lines (slashUsed[row + col]) and \\ lines (backslashUsed[row &minus; col + ${n - 1}]) are taken.`,
      table: board({}, -1),
      vars: taken({ row: 0, 'ways (total so far)': 0 })
    });

    // returns why it came back: 'full' (a complete board) or 'stuck'
    function place(row) {
      if (row === n) {
        ways++;
        if (!firstWay) firstWay = [...queenCol];
        const cls = {};
        for (let r = 0; r < n; r++) cls[`${r},${queenCol[r]}`] = 'ans';
        frames.push({
          note: `row = ${n} = n: all ${n} rows have a queen, and no two attack each other. place(${n}) returns 1. That is way number <b>${ways}</b>. Now we go back and look for more.`,
          table: board(cls, n - 1),
          vars: taken({ row, 'ways (total so far)': ways })
        });
        return 'full';
      }
      let skipped = [];
      for (let col = 0; col < n; col++) {
        if (attacked(row, col)) { skipped.push(why(row, col)); continue; }
        // choose
        columnUsed[col] = 1; slashUsed[row + col] = 1; backslashUsed[row - col + n - 1] = 1; queenCol[row] = col;
        frames.push({
          note: `row = ${row}. ${skipped.length ? 'Skip ' + skipped.join('; ') + '. ' : ''}col = ${col} is safe, so we place a queen at (${row}, ${col}) and mark columnUsed[${col}], slashUsed[${row + col}] and backslashUsed[${row - col + n - 1}] as taken. Then we call place(${row + 1}).`,
          table: board({ [`${row},${col}`]: 'cur' }, row),
          vars: taken({ row, col, 'ways (total so far)': ways })
        });
        // explore
        const back = place(row + 1);
        // un-choose (show the board just before the queen is lifted)
        let note;
        const cls = { [`${row},${col}`]: 'cmp' };
        if (back === 'full') {
          note = `Back in row ${row}. Undo: lift the queen from (${row}, ${col}) and clear its three marks, so we can try the next column.`;
        } else {
          const dead = T.range(n).every(square => attacked(row + 1, square));
          if (dead) for (let square = 0; square < n; square++) cls[`${row + 1},${square}`] = 'bad';
          note = dead
            ? `Dead end: every square in row ${row + 1} is attacked. The queen at (${row}, ${col}) leads nowhere, so go back to row ${row}: lift it and clear its three marks.`
            : `Row ${row + 1} has no safe square left to try. Everything that starts with the queen at (${row}, ${col}) is done, so go back to row ${row}: lift it and clear its three marks.`;
        }
        frames.push({ note, table: board(cls, row), vars: taken({ row, col, 'ways (total so far)': ways }) });
        columnUsed[col] = 0; slashUsed[row + col] = 0; backslashUsed[row - col + n - 1] = 0; queenCol[row] = -1;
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
        cells: T.range(n).map(row => T.range(n).map(col => (firstWay[row] === col ? 'Q' : ''))),
        cls: Object.fromEntries(T.range(n).map(row => [`${row},${firstWay[row]}`, 'ans']))
      } : board({}, -1),
      vars: { 'place(0) returns': ways },
      done: true,
      result: String(ways)
    });
    return frames;
  }
});
