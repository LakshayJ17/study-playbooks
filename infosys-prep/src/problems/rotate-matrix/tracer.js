TRACE.register('rotate-matrix', {
  inputs: [
    { id: 'grid', label: 'grid (n rows of n numbers)', value: '1 2 3\n4 5 6\n7 8 9', type: 'textarea', rows: 4 }
  ],
  run(inp, T) {
    const grid = T.lines(inp.grid).map(line => T.ints(line, 'Each row'));
    const n = grid.length;
    T.check(n > 0, 'Type at least one row.');
    T.check(grid.every(line => line.length === n), `The grid must be square: ${n} rows, so every row needs ${n} numbers.`);
    T.check(n <= 6, 'Keep the grid at 6 x 6 or smaller so the steps stay readable.');

    const frames = [];
    const labels = T.range(n).map(String);
    function table(title, hl, moved) {
      const cls = {};
      (moved || []).forEach(key => { cls[key] = 'dim'; });
      (hl || []).forEach(key => { cls[key] = 'cur'; });
      return { title, rowLabels: labels, colLabels: labels, cells: grid.map(line => [...line]), cls };
    }

    frames.push({
      note: `We must turn this ${n} by ${n} grid a quarter turn clockwise, using only swaps inside the grid. Two flips do it. Step 1 is the <b>transpose</b>: a flip across the diagonal (the cells from the top-left to the bottom-right). For every cell right of the diagonal (<code>col &gt; row</code>), swap <code>grid[row][col]</code> with its mirror image <code>grid[col][row]</code>. The diagonal cells stay where they are.`,
      table: table('grid', [], []),
      vars: { n }
    });

    const swapped = [];
    for (let row = 0; row < n; row++) {
      for (let col = row + 1; col < n; col++) {
        const first = grid[row][col], second = grid[col][row];
        [grid[row][col], grid[col][row]] = [grid[col][row], grid[row][col]];
        swapped.push(row + ',' + col, col + ',' + row);
        frames.push({
          note: `Transpose, row = ${row}, col = ${col}: swap the ${first} at row ${row}, column ${col} with the ${second} at row ${col}, column ${row}. They are mirror images across the diagonal.`,
          table: table('grid (transposing)', [row + ',' + col, col + ',' + row], swapped),
          vars: { row, col }
        });
      }
    }

    frames.push({
      note: `The transpose is done. Row 0 now reads ${grid[0].join(' ')}: it was column 0 before. Each row is now the answer's row, but backwards. Step 2: <b>reverse every row</b> by swapping <code>grid[row][col]</code> with <code>grid[row][n-1-col]</code> for col = 0 up to n // 2 &minus; 1, so the left half trades places with the right half.`,
      table: table('grid (transposed)', [], []),
      vars: { n }
    });

    const done = [];
    for (let row = 0; row < n; row++) {
      for (let col = 0; col < Math.floor(n / 2); col++) {
        const mirror = n - 1 - col;
        const first = grid[row][col], second = grid[row][mirror];
        [grid[row][col], grid[row][mirror]] = [grid[row][mirror], grid[row][col]];
        frames.push({
          note: `Reverse row ${row}: swap the ${first} at column ${col} with the ${second} at column ${mirror}, its mirror position in the row.${n % 2 === 1 ? ` The middle cell, column ${(n - 1) / 2}, stays.` : ''}`,
          table: table('grid (reversing rows)', [row + ',' + col, row + ',' + mirror], done),
          vars: { row, col, 'n-1-col': mirror }
        });
      }
      for (let col = 0; col < n; col++) done.push(row + ',' + col);
    }

    const result = grid.map(line => line.join(' ')).join(' / ');
    frames.push({
      note: `Every row is reversed, so the grid is turned a quarter turn clockwise. The old left column (read from the bottom up) is now the top row: <b>${grid[0].join(' ')}</b>. The program prints ${n} line${n === 1 ? '' : 's'}; the answer below shows them with a / between lines.`,
      table: table('grid (rotated)', [], []),
      vars: { n },
      done: true,
      result
    });
    return frames;
  }
});
