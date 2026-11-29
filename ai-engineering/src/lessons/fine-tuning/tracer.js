TRACE.register('lora-update', {
  inputs: [
    { id: 'w', label: 'Frozen matrix W (one row per line)', type: 'textarea', value: '2 0 1 0\n0 3 0 1\n1 0 2 0\n0 1 0 3' },
    { id: 'a', label: 'Column A (one number per row of W)', value: '1 0 2 1' },
    { id: 'b', label: 'Row B (one number per column of W)', value: '0 1 0 -1' }
  ],
  run(inp, T) {
    const rows = T.lines(inp.w);
    T.check(rows.length > 0, 'W is empty. Type one row of numbers per line, for example 2 0 1 0.');
    const W = rows.map((line, i) => T.nums(line, `Row ${i} of W`));
    const n = W.length;
    T.check(n >= 2 && n <= 6, 'Give W between 2 and 6 rows so the steps stay readable.');
    W.forEach((row, i) => T.check(row.length === n, `Row ${i} of W has ${row.length} numbers. W must be square: ${n} rows of ${n} numbers.`));
    const A = T.nums(inp.a, 'Column A');
    const B = T.nums(inp.b, 'Row B');
    T.check(A.length === n, `A needs ${n} numbers, one for each row of W. It has ${A.length}.`);
    T.check(B.length === n, `B needs ${n} numbers, one for each column of W. It has ${B.length}.`);

    const labels = T.range(n).map(i => 'row ' + i);
    const cols = T.range(n).map(j => 'col ' + j);
    const blank = () => T.range(n).map(() => T.range(n).map(() => ''));
    const rowCls = (i, c) => Object.fromEntries(T.range(n).map(j => [`${i},${j}`, c]));
    const frames = [];

    frames.push({
      note: `W is the big frozen matrix: ${n} × ${n} = <b>${n * n}</b> numbers that training will not touch. LoRA learns only the column A and the row B: ${n} + ${n} = <b>${2 * n}</b> numbers.`,
      table: { title: 'W (frozen)', rowLabels: labels, colLabels: cols, cells: W.map(r => r.map(v => T.r(v))) },
      arrays: [{ label: 'A (a column, read top to bottom)', values: A }, { label: 'B (a row)', values: B }],
      vars: { 'numbers in W': n * n, 'numbers in A and B': 2 * n }
    });

    const AB = blank();
    for (let i = 0; i < n; i++) {
      AB[i] = B.map(v => T.r(A[i] * v));
      frames.push({
        note: `Row ${i} of A·B is A[${i}] × B = ${T.r(A[i])} × [${B.join(', ')}] = <b>[${AB[i].join(', ')}]</b>. Each row is just B scaled by one number.`,
        table: { title: 'A·B, built one row at a time', rowLabels: labels, colLabels: cols, cells: T.clone(AB), cls: rowCls(i, 'cur') },
        arrays: [{ label: 'A', values: A, cls: { [i]: 'cur' } }, { label: 'B', values: B, cls: Object.fromEntries(T.range(n).map(j => [j, 'cur'])) }]
      });
    }
    frames.push({
      note: `A·B is a full ${n} × ${n} matrix made from only ${2 * n} numbers. Every row is a multiple of B, which is what <b>rank 1</b> means. A rank 8 update would add up 8 such pieces.`,
      table: { title: 'A·B (rank 1)', rowLabels: labels, colLabels: cols, cells: T.clone(AB) },
      vars: { rank: 1 }
    });

    const out = blank();
    for (let i = 0; i < n; i++) {
      out[i] = W[i].map((v, j) => T.r(v + AB[i][j]));
      frames.push({
        note: `Row ${i}: W row [${W[i].map(v => T.r(v)).join(', ')}] + A·B row [${AB[i].join(', ')}] = <b>[${out[i].join(', ')}]</b>. The original W is still kept; this is what the model uses.`,
        table: { title: 'W + A·B', rowLabels: labels, colLabels: cols, cells: T.clone(out), cls: rowCls(i, 'ok') }
      });
    }

    let changed = 0;
    const cls = {};
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      if (AB[i][j] !== 0) { changed++; cls[`${i},${j}`] = 'win'; }
    }
    frames.push({
      note: `${changed} of the ${n * n} numbers moved (in blue), steered by only ${2 * n} trained numbers. With d = 4,096 and r = 8 the same idea trains 65,536 numbers instead of 16,777,216.`,
      table: { title: 'W + A·B (changed numbers in blue)', rowLabels: labels, colLabels: cols, cells: T.clone(out), cls },
      vars: { 'trained numbers': 2 * n, 'numbers in W': n * n, 'numbers changed': changed },
      done: true, result: out.map(r => r.join(' ')).join('; '), resultLabel: 'W + A·B'
    });
    return frames;
  }
});
