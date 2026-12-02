TRACE.register('spiral-matrix', {
  inputs: [
    { id: 'grid', label: 'grid (one row per line)', value: '1 2 3 4\n5 6 7 8\n9 10 11 12', type: 'textarea', rows: 4 }
  ],
  run(inp, T) {
    const grid = T.lines(inp.grid).map(line => T.ints(line, 'Each row'));
    T.check(grid.length > 0, 'Type at least one row.');
    const rows = grid.length, cols = grid[0].length;
    T.check(grid.every(row => row.length === cols), 'Every row needs the same number of values.');
    T.check(rows <= 6 && cols <= 6, 'Keep the grid at 6 x 6 or smaller so the steps stay readable.');

    const frames = [];
    const done = new Set();
    const order = [];
    let top = 0, bottom = rows - 1, left = 0, right = cols - 1;

    function table(cur) {
      const cls = {};
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
        if (done.has(i + ',' + j)) cls[i + ',' + j] = 'dim';
        else if (i >= top && i <= bottom && j >= left && j <= right) cls[i + ',' + j] = 'win';
      }
      if (cur) cls[cur] = 'cur';
      return { title: 'grid (teal = inside the four boundaries, grey = printed)', rowLabels: T.range(rows).map(i => 'row ' + i), colLabels: T.range(cols).map(j => 'col ' + j), cells: grid.map(row => [...row]), cls };
    }
    const bounds = () => ({ top, bottom, left, right });
    const orderArr = () => [{ label: 'order', values: order.length ? [...order] : ['-'] }];

    frames.push({
      note: `We must print every number of this ${rows} by ${cols} grid once, in spiral order: right along the top, down the right side, left along the bottom, up the left side, then the same inside. The part not printed yet (teal) is always a rectangle, so four numbers describe it: rows <code>top</code> = 0 to <code>bottom</code> = ${bottom}, and columns <code>left</code> = 0 to <code>right</code> = ${right}. Each round prints its four sides and moves each edge one step in.`,
      table: table(null), arrays: orderArr(), vars: bounds()
    });

    function visit(i, j, side) {
      order.push(grid[i][j]);
      done.add(i + ',' + j);
      frames.push({
        note: `${side}: the cell at row ${i}, column ${j} (<code>grid[${i}][${j}]</code>) holds ${grid[i][j]}. It goes into <code>order</code>.`,
        table: table(i + ',' + j), arrays: orderArr(), vars: bounds()
      });
    }
    function moved(msg) {
      frames.push({ note: msg, table: table(null), arrays: orderArr(), vars: bounds() });
    }

    while (top <= bottom && left <= right) {
      for (let j = left; j <= right; j++) visit(top, j, `Side 1, top row ${top}, left to right`);
      top++;
      moved(`Row ${top - 1} is finished, so the top edge moves in: <code>top</code> becomes ${top}. Side 2 will start below the corner that was just printed.`);
      if (top <= bottom) {
        for (let i = top; i <= bottom; i++) visit(i, right, `Side 2, right column ${right}, top to bottom`);
        right--;
        moved(`Column ${right + 1} is finished, so <code>right</code> becomes ${right}.`);
      } else {
        right--;
        moved(`Side 2 has no cells: its loop runs from row <code>top</code> = ${top} to row <code>bottom</code> = ${bottom}, which is empty. The code still moves <code>right</code> to ${right}.`);
      }
      if (top <= bottom) {
        for (let j = right; j >= left; j--) visit(bottom, j, `Side 3, bottom row ${bottom}, right to left`);
        bottom--;
        moved(`Row ${bottom + 1} is finished, so <code>bottom</code> becomes ${bottom}.`);
      } else {
        moved(`<code>top</code> = ${top} is past <code>bottom</code> = ${bottom}: no row is left, so side 3 is skipped. Without this check, row ${bottom} (already printed) would be walked again.`);
      }
      if (left <= right) {
        if (bottom >= top) {
          for (let i = bottom; i >= top; i--) visit(i, left, `Side 4, left column ${left}, bottom to top`);
          left++;
          moved(`Column ${left - 1} is finished, so <code>left</code> becomes ${left}.`);
        } else {
          left++;
          moved(`Side 4 has no cells: its loop runs from row <code>bottom</code> = ${bottom} up to row <code>top</code> = ${top}, which is empty. The code still moves <code>left</code> to ${left}.`);
        }
      } else {
        moved(`<code>left</code> = ${left} is past <code>right</code> = ${right}: no column is left, so side 4 is skipped. Without this check, column ${left} (already printed) would be walked again.`);
      }
    }

    frames.push({
      note: `Now <code>top</code> &gt; <code>bottom</code> or <code>left</code> &gt; <code>right</code>, so nothing is left inside the boundaries. All ${rows * cols} numbers are in <code>order</code>: <b>${order.join(' ')}</b>.`,
      table: table(null), arrays: orderArr(), vars: bounds(),
      done: true,
      result: order.join(' ')
    });
    return frames;
  }
});
