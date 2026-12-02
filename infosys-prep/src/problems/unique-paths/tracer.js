TRACE.register('unique-paths', {
  inputs: [
    { id: 'grid', label: 'grid (one row per line: 0 = open, 1 = blocked)', value: '0 0 0 0\n0 1 0 0\n0 0 0 0', type: 'textarea', rows: 4 }
  ],
  run(inp, T) {
    const text = T.grid(inp.grid);
    T.check(text.length > 0, 'Type at least one row.');
    const cols = text[0].length;
    T.check(text.every(row => row.length === cols), 'Every row needs the same number of cells.');
    T.check(text.every(row => row.every(ch => ch === '0' || ch === '1')), 'Use only 0 (open) and 1 (blocked).');
    T.check(text.length <= 6 && cols <= 6, 'Keep the grid at 6 x 6 or smaller so the steps stay readable.');

    const rows = text.length;
    const MOD = 1000000007;
    const grid = text.map(row => row.map(Number));
    const paths = grid.map(row => row.map(() => null));   // null = not filled yet
    const frames = [];

    function table(cur, from) {
      const cls = {};
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) if (grid[i][j] === 1) cls[i + ',' + j] = 'dim';
      (from || []).forEach(([i, j]) => { cls[i + ',' + j] = 'cmp'; });
      if (cur) cls[cur[0] + ',' + cur[1]] = 'cur';
      return {
        title: 'paths[i][j] = paths from the start (0, 0) to cell (i, j)   (# = blocked)',
        rowLabels: T.range(rows).map(i => 'row ' + i),
        colLabels: T.range(cols).map(j => 'col ' + j),
        cells: paths.map((row, i) => row.map((count, j) => (grid[i][j] === 1 ? '#' : count === null ? '' : count))),
        cls
      };
    }

    frames.push({
      note: `The grid has rows = ${rows} and cols = ${cols}; a cell holding 1 is blocked. The robot starts at the top-left cell (0, 0) and must reach the bottom-right cell, stepping only right or down, and we count the different paths. Cell (i, j) means row i, column j. We fill paths row by row, left to right. Each open cell gets (paths from above) + (paths from the left), because the last step into a cell is either down or right.`,
      table: table(null),
      vars: { rows, cols }
    });

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        let note;
        const from = [];
        if (grid[i][j] === 1) {
          paths[i][j] = 0;
          note = `Cell (${i}, ${j}) is blocked, so paths[${i}][${j}] = 0: no path may stand here. It is shown as #.`;
        } else if (i === 0 && j === 0) {
          paths[i][j] = 1;
          note = 'The start (0, 0): there is exactly one way to be here (do not move), so paths[0][0] = 1.';
        } else {
          const up = i > 0 ? paths[i - 1][j] : 0;
          const left = j > 0 ? paths[i][j - 1] : 0;
          if (i > 0) from.push([i - 1, j]);
          if (j > 0) from.push([i, j - 1]);
          paths[i][j] = (up + left) % MOD;
          const upText = i > 0 ? `up = paths[${i - 1}][${j}] = ${up}` : 'up = 0 (top row: nothing above)';
          const leftText = j > 0 ? `left = paths[${i}][${j - 1}] = ${left}` : 'left = 0 (first column: nothing to the left)';
          note = `Cell (${i}, ${j}): ${upText}, ${leftText}. Paths arrive either from above or from the left. So paths[${i}][${j}] = ${up} + ${left} = <b>${paths[i][j]}</b>.`;
        }
        frames.push({ note, table: table([i, j], from), vars: { i, j, 'paths[i][j]': paths[i][j] } });
      }
    }

    const answer = paths[rows - 1][cols - 1];
    const fin = table(null);
    fin.cls[(rows - 1) + ',' + (cols - 1)] = answer ? 'ans' : 'bad';
    frames.push({
      note: `The table is full. The end cell (${rows - 1}, ${cols - 1}) holds paths[${rows - 1}][${cols - 1}] = ${answer}, so there ${answer === 1 ? 'is 1 path' : `are ${answer} paths`}.`,
      table: fin,
      vars: { answer },
      done: true,
      result: String(answer)
    });
    return frames;
  }
});
