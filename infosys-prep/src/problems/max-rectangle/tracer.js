TRACE.register('max-rectangle', {
  inputs: [
    { id: 'grid', label: 'grid (one row per line, 0 and 1)', value: '0 1 1 0 1\n1 1 1 1 0\n1 1 1 1 1\n1 1 1 0 1', type: 'textarea', rows: 5 }
  ],
  run(inp, T) {
    const g = T.grid(inp.grid);
    T.check(g.length > 0, 'Type at least one row.');
    const C = g[0].length;
    T.check(g.every(row => row.length === C), 'Every row needs the same number of cells.');
    T.check(g.every(row => row.every(ch => ch === '0' || ch === '1')), 'Use only 0 and 1.');
    T.check(g.length <= 6 && C <= 7, 'Keep the grid at 6 rows and 7 columns or smaller so the steps stay readable.');
    const R = g.length;
    const grid = g.map(row => row.map(Number));

    const frames = [];
    const h = Array(C).fill(0);
    let best = 0;
    let bestAt = null;                        // [row, first column, last column, height] of the best rectangle so far

    function table(r, rect) {
      const cls = {};
      for (let rr = 0; rr < R; rr++) for (let c = 0; c < C; c++) {
        if (grid[rr][c] === 0) cls[rr + ',' + c] = 'dim';
        else if (rr === r) cls[rr + ',' + c] = 'cur';
      }
      if (rect) {
        const [rb, c1, c2, ht] = rect;
        for (let rr = rb - ht + 1; rr <= rb; rr++) for (let c = c1; c <= c2; c++) cls[rr + ',' + c] = 'ans';
      }
      return { title: 'grid', rowLabels: T.range(R).map(x => 'r=' + x), colLabels: T.range(C).map(x => 'c=' + x), cells: grid.map(row => [...row]), cls };
    }

    frames.push({
      note: `We treat every row as the floor of a bar chart. h[c] counts the unbroken 1s in column c, from the current row upwards. Then we find the largest rectangle in that bar chart, exactly as in the Histogram problem.`,
      table: table(-1, null),
      arrays: [{ label: 'h', values: [...h] }],
      vars: { R, C, best }
    });

    for (let r = 0; r < R; r++) {
      const grew = [], reset = [];
      for (let c = 0; c < C; c++) {
        if (grid[r][c] === 1) { h[c] += 1; grew.push(c); } else { h[c] = 0; reset.push(c); }
      }
      frames.push({
        note: `Row ${r}: ` + (grew.length ? `a 1 in column${grew.length === 1 ? '' : 's'} ${grew.join(', ')} adds one to ${grew.length === 1 ? 'that bar' : 'each of those bars'}. ` : '') +
          (reset.length ? `A 0 in column${reset.length === 1 ? '' : 's'} ${reset.join(', ')} breaks ${reset.length === 1 ? 'the bar, so it drops' : 'those bars, so they drop'} to 0. ` : '') +
          `Now h = [${h.join(', ')}].`,
        table: table(r, null),
        arrays: [{ label: 'h (bar heights for this row)', values: [...h], cls: Object.fromEntries(T.range(C).map(c => [c, h[c] ? 'win' : 'dim'])) }],
        vars: { r, best }
      });

      // nearest shorter bar on each side, with a monotonic stack (same as the code)
      const left = Array(C).fill(-1), right = Array(C).fill(C);
      let stack = [];
      for (let i = 0; i < C; i++) {
        while (stack.length && h[stack[stack.length - 1]] >= h[i]) stack.pop();
        if (stack.length) left[i] = stack[stack.length - 1];
        stack.push(i);
      }
      stack = [];
      for (let i = C - 1; i >= 0; i--) {
        while (stack.length && h[stack[stack.length - 1]] >= h[i]) stack.pop();
        if (stack.length) right[i] = stack[stack.length - 1];
        stack.push(i);
      }
      const area = T.range(C).map(i => h[i] * (right[i] - left[i] - 1));
      let rowBest = 0, k = 0;
      area.forEach((x, i) => { if (x > rowBest) { rowBest = x; k = i; } });
      let msg;
      if (rowBest > best) {
        best = rowBest;
        bestAt = [r, left[k] + 1, right[k] - 1, h[k]];
        msg = ` That beats the old best, so best = ${best}.`;
      } else {
        msg = ` The best stays ${best}.`;
      }
      frames.push({
        note: rowBest
          ? `Histogram of row ${r}: for each bar, left and right are the nearest shorter bars, and area = h[i] &times; (right &minus; left &minus; 1). The biggest is bar ${k}: ${h[k]} &times; (${right[k]} &minus; ${left[k] < 0 ? '(' + left[k] + ')' : left[k]} &minus; 1) = <b>${rowBest}</b>, columns ${left[k] + 1} to ${right[k] - 1}, ${h[k]} row${h[k] === 1 ? '' : 's'} tall.` + msg
          : `Every bar of row ${r} has height 0, so no rectangle stands on this row.` + msg,
        table: table(r, rowBest ? [r, left[k] + 1, right[k] - 1, h[k]] : null),
        arrays: [
          { label: 'h', values: [...h], cls: rowBest ? { [k]: 'ans' } : {} },
          { label: 'left (nearest shorter on the left)', values: [...left] },
          { label: 'right (nearest shorter on the right)', values: [...right] },
          { label: 'area', values: area, cls: rowBest ? { [k]: 'ans' } : {} }
        ],
        vars: { r, 'best in this row': rowBest, best }
      });
    }

    frames.push({
      note: best
        ? `Every row has been the floor once. The largest rectangle of 1s has area <b>${best}</b> (green).`
        : 'The grid has no 1 at all, so the answer is 0.',
      table: table(-1, bestAt),
      vars: { best },
      done: true,
      result: String(best)
    });
    return frames;
  }
});
