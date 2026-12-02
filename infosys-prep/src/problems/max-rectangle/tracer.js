TRACE.register('max-rectangle', {
  inputs: [
    { id: 'grid', label: 'grid (one row per line, 0 and 1)', value: '0 1 1 0 1\n1 1 1 1 0\n1 1 1 1 1\n1 1 1 0 1', type: 'textarea', rows: 5 }
  ],
  run(inp, T) {
    const g = T.grid(inp.grid);
    T.check(g.length > 0, 'Type at least one row.');
    const cols = g[0].length;
    T.check(g.every(row => row.length === cols), 'Every row needs the same number of cells.');
    T.check(g.every(row => row.every(ch => ch === '0' || ch === '1')), 'Use only 0 and 1.');
    T.check(g.length <= 6 && cols <= 7, 'Keep the grid at 6 rows and 7 columns or smaller so the steps stay readable.');
    const rows = g.length;
    const grid = g.map(row => row.map(Number));

    const frames = [];
    const heights = Array(cols).fill(0);   // heights[col] = 1s stacked up to the current row
    let best = 0;
    let bestAt = null;                        // [row, first column, last column, height] of the best rectangle so far

    function table(r, rect) {
      const cls = {};
      for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
        if (grid[row][col] === 0) cls[row + ',' + col] = 'dim';
        else if (row === r) cls[row + ',' + col] = 'cur';
      }
      if (rect) {
        const [bottomRow, firstCol, lastCol, height] = rect;
        for (let row = bottomRow - height + 1; row <= bottomRow; row++) for (let col = firstCol; col <= lastCol; col++) cls[row + ',' + col] = 'ans';
      }
      return { title: 'grid', rowLabels: T.range(rows).map(x => 'row ' + x), colLabels: T.range(cols).map(x => 'col ' + x), cells: grid.map(row => [...row]), cls };
    }

    frames.push({
      note: `The grid has ${rows} row${rows === 1 ? '' : 's'} and ${cols} column${cols === 1 ? '' : 's'} of 0s and 1s. We want the biggest solid rectangle of 1s. We stand on each row in turn and look up. heights[col] counts the 1s stacked one above another in column col, ending at that row. These heights form a bar chart, and we find the biggest rectangle under it. Every rectangle of 1s has a bottom row, so trying every row finds it.`,
      table: table(-1, null),
      arrays: [{ label: 'heights', values: [...heights] }],
      vars: { rows, cols, best }
    });

    for (let r = 0; r < rows; r++) {
      const grew = [], reset = [];
      for (let c = 0; c < cols; c++) {
        if (grid[r][c] === 1) { heights[c] += 1; grew.push(c); } else { heights[c] = 0; reset.push(c); }
      }
      frames.push({
        note: `Row ${r}: ` + (grew.length ? `a 1 in column${grew.length === 1 ? '' : 's'} ${grew.join(', ')} adds one to ${grew.length === 1 ? 'that bar' : 'each of those bars'}. ` : '') +
          (reset.length ? `A 0 in column${reset.length === 1 ? '' : 's'} ${reset.join(', ')} breaks ${reset.length === 1 ? 'the bar, so it drops' : 'those bars, so they drop'} to 0. ` : '') +
          `Now heights = [${heights.join(', ')}].`,
        table: table(r, null),
        arrays: [{ label: 'heights (bars for this row)', values: [...heights], cls: Object.fromEntries(T.range(cols).map(c => [c, heights[c] ? 'win' : 'dim'])) }],
        vars: { row: r, best }
      });

      // nearest shorter bar on each side, with a stack (same as the code)
      const left = Array(cols).fill(-1), right = Array(cols).fill(cols);
      let stack = [];
      for (let i = 0; i < cols; i++) {
        while (stack.length && heights[stack[stack.length - 1]] >= heights[i]) stack.pop();
        if (stack.length) left[i] = stack[stack.length - 1];
        stack.push(i);
      }
      stack = [];
      for (let i = cols - 1; i >= 0; i--) {
        while (stack.length && heights[stack[stack.length - 1]] >= heights[i]) stack.pop();
        if (stack.length) right[i] = stack[stack.length - 1];
        stack.push(i);
      }
      const area = T.range(cols).map(i => heights[i] * (right[i] - left[i] - 1));
      let rowBest = 0, bestBar = 0;          // bestBar = the bar that gives the biggest area in this row
      area.forEach((x, i) => { if (x > rowBest) { rowBest = x; bestBar = i; } });
      let msg;
      if (rowBest > best) {
        best = rowBest;
        bestAt = [r, left[bestBar] + 1, right[bestBar] - 1, heights[bestBar]];
        msg = ` That is bigger than the best so far, so best = ${best}.`;
      } else {
        msg = ` The best stays ${best}.`;
      }
      frames.push({
        note: rowBest
          ? `Bar chart of row ${r}: each bar is the shortest bar of one rectangle, stretched until a shorter bar blocks it. left[i] and right[i] are the columns of the nearest shorter bars, and area = heights[i] &times; (right[i] &minus; left[i] &minus; 1). The biggest comes from the bar in column ${bestBar}: ${heights[bestBar]} &times; (${right[bestBar]} &minus; ${left[bestBar] < 0 ? '(' + left[bestBar] + ')' : left[bestBar]} &minus; 1) = <b>${rowBest}</b>. It covers columns ${left[bestBar] + 1} to ${right[bestBar] - 1} and is ${heights[bestBar]} row${heights[bestBar] === 1 ? '' : 's'} tall.` + msg
          : `Every bar of row ${r} has height 0, so no rectangle stands on this row.` + msg,
        table: table(r, rowBest ? [r, left[bestBar] + 1, right[bestBar] - 1, heights[bestBar]] : null),
        arrays: [
          { label: 'heights', values: [...heights], cls: rowBest ? { [bestBar]: 'ans' } : {} },
          { label: 'left (nearest shorter on the left)', values: [...left] },
          { label: 'right (nearest shorter on the right)', values: [...right] },
          { label: 'area (height × width)', values: area, cls: rowBest ? { [bestBar]: 'ans' } : {} }
        ],
        vars: { row: r, 'best in this row': rowBest, best }
      });
    }

    frames.push({
      note: best
        ? `Every row has been the bottom row once. The largest rectangle of 1s has area <b>${best}</b> (green).`
        : 'The grid has no 1 at all, so the answer is 0.',
      table: table(-1, bestAt),
      vars: { best },
      done: true,
      result: String(best)
    });
    return frames;
  }
});
