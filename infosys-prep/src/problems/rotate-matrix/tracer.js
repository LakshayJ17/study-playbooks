TRACE.register('rotate-matrix', {
  inputs: [
    { id: 'mat', label: 'mat (n rows of n numbers)', value: '1 2 3\n4 5 6\n7 8 9', type: 'textarea', rows: 4 }
  ],
  run(inp, T) {
    const mat = T.lines(inp.mat).map(l => T.ints(l, 'Each row'));
    const n = mat.length;
    T.check(n > 0, 'Type at least one row.');
    T.check(mat.every(row => row.length === n), `The matrix must be square: ${n} rows, so every row needs ${n} numbers.`);
    T.check(n <= 6, 'Keep the matrix at 6 x 6 or smaller so the steps stay readable.');

    const frames = [];
    const labels = T.range(n).map(String);
    function table(title, hl, moved) {
      const cls = {};
      (moved || []).forEach(k => { cls[k] = 'dim'; });
      (hl || []).forEach(k => { cls[k] = 'cur'; });
      return { title, rowLabels: labels, colLabels: labels, cells: mat.map(row => [...row]), cls };
    }

    frames.push({
      note: `Step 1 is the <b>transpose</b>: swap <code>mat[i][j]</code> with <code>mat[j][i]</code> for every cell right of the diagonal (<code>j &gt; i</code>). The diagonal cells (0,0), (1,1), ... stay where they are.`,
      table: table('mat', [], []),
      vars: { n }
    });

    const swapped = [];
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const a = mat[i][j], b = mat[j][i];
        [mat[i][j], mat[j][i]] = [mat[j][i], mat[i][j]];
        swapped.push(i + ',' + j, j + ',' + i);
        frames.push({
          note: `Transpose, <code>i</code> = ${i}, <code>j</code> = ${j}: swap <code>mat[${i}][${j}]</code> = ${a} with <code>mat[${j}][${i}]</code> = ${b}.`,
          table: table('mat (transposing)', [i + ',' + j, j + ',' + i], swapped),
          vars: { i, j }
        });
      }
    }

    frames.push({
      note: `The transpose is done. Row 0 now reads ${mat[0].join(' ')}: it was column 0 before. Step 2: <b>reverse every row</b> by swapping <code>mat[i][j]</code> with <code>mat[i][n-1-j]</code> for <code>j</code> = 0 to n / 2 &minus; 1.`,
      table: table('mat (transposed)', [], []),
      vars: { n }
    });

    const done = [];
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < Math.floor(n / 2); j++) {
        const k = n - 1 - j;
        const a = mat[i][j], b = mat[i][k];
        [mat[i][j], mat[i][k]] = [mat[i][k], mat[i][j]];
        frames.push({
          note: `Reverse row ${i}, <code>j</code> = ${j}: swap <code>mat[${i}][${j}]</code> = ${a} with <code>mat[${i}][${k}]</code> = ${b}.${n % 2 === 1 ? ` The middle cell <code>mat[${i}][${(n - 1) / 2}]</code> stays.` : ''}`,
          table: table('mat (reversing rows)', [i + ',' + j, i + ',' + k], done),
          vars: { i, j, 'n-1-j': k }
        });
      }
      for (let j = 0; j < n; j++) done.push(i + ',' + j);
    }

    const result = mat.map(row => row.join(' ')).join(' / ');
    frames.push({
      note: `Every row is reversed, so the matrix is turned a quarter turn clockwise. The old left column (read from the bottom up) is now the top row: <b>${mat[0].join(' ')}</b>. The program prints ${n} line${n === 1 ? '' : 's'}; the answer below shows them with a / between lines.`,
      table: table('mat (rotated)', [], []),
      vars: { n },
      done: true,
      result
    });
    return frames;
  }
});
