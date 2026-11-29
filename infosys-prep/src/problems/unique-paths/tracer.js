TRACE.register('unique-paths', {
  inputs: [
    { id: 'grid', label: 'grid (one row per line: 0 = open, 1 = blocked)', value: '0 0 0 0\n0 1 0 0\n0 0 0 0', type: 'textarea', rows: 4 }
  ],
  run(inp, T) {
    const g = T.grid(inp.grid);
    T.check(g.length > 0, 'Type at least one row.');
    const C = g[0].length;
    T.check(g.every(row => row.length === C), 'Every row needs the same number of cells.');
    T.check(g.every(row => row.every(ch => ch === '0' || ch === '1')), 'Use only 0 (open) and 1 (blocked).');
    T.check(g.length <= 6 && C <= 6, 'Keep the grid at 6 x 6 or smaller so the steps stay readable.');

    const R = g.length;
    const MOD = 1000000007;
    const grid = g.map(row => row.map(Number));
    const dp = grid.map(row => row.map(() => null));   // null = not filled yet
    const frames = [];

    function table(cur, from) {
      const cls = {};
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (grid[r][c] === 1) cls[r + ',' + c] = 'dim';
      (from || []).forEach(([r, c]) => { cls[r + ',' + c] = 'cmp'; });
      if (cur) cls[cur[0] + ',' + cur[1]] = 'cur';
      return {
        title: 'dp[r][c] = paths from (0, 0) to (r, c)   (# = blocked)',
        rowLabels: T.range(R).map(r => 'r=' + r),
        colLabels: T.range(C).map(c => 'c=' + c),
        cells: dp.map((row, r) => row.map((v, c) => (grid[r][c] === 1 ? '#' : v === null ? '' : v))),
        cls
      };
    }

    frames.push({
      note: `The grid has R = ${R} rows and C = ${C} columns. We fill dp row by row, left to right. Each open cell gets (paths from above) + (paths from the left), because the last step into a cell is either down or right.`,
      table: table(null),
      vars: { R, C }
    });

    for (let r = 0; r < R; r++) {
      for (let c = 0; c < C; c++) {
        let note;
        const from = [];
        if (grid[r][c] === 1) {
          dp[r][c] = 0;
          note = `(${r}, ${c}) is blocked, so dp[${r}][${c}] = 0: no path may stand here. It is shown as #.`;
        } else if (r === 0 && c === 0) {
          dp[r][c] = 1;
          note = 'The start (0, 0): there is exactly one way to be here (do not move), so dp[0][0] = 1.';
        } else {
          const up = r > 0 ? dp[r - 1][c] : 0;
          const left = c > 0 ? dp[r][c - 1] : 0;
          if (r > 0) from.push([r - 1, c]);
          if (c > 0) from.push([r, c - 1]);
          dp[r][c] = (up + left) % MOD;
          const upTxt = r > 0 ? `up = dp[${r - 1}][${c}] = ${up}` : 'up = 0 (top row: nothing above)';
          const leftTxt = c > 0 ? `left = dp[${r}][${c - 1}] = ${left}` : 'left = 0 (first column: nothing to the left)';
          note = `(${r}, ${c}): ${upTxt}, ${leftTxt}. So dp[${r}][${c}] = ${up} + ${left} = <b>${dp[r][c]}</b>.`;
        }
        frames.push({ note, table: table([r, c], from), vars: { r, c, 'dp[r][c]': dp[r][c] } });
      }
    }

    const ans = dp[R - 1][C - 1];
    const fin = table(null);
    fin.cls[(R - 1) + ',' + (C - 1)] = ans ? 'ans' : 'bad';
    frames.push({
      note: `The table is full. The end cell (${R - 1}, ${C - 1}) holds dp[${R - 1}][${C - 1}] = ${ans}, so there ${ans === 1 ? 'is 1 path' : `are ${ans} paths`}.`,
      table: fin,
      vars: { answer: ans },
      done: true,
      result: String(ans)
    });
    return frames;
  }
});
