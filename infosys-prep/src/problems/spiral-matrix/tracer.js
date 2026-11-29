TRACE.register('spiral-matrix', {
  inputs: [
    { id: 'mat', label: 'mat (one row per line)', value: '1 2 3 4\n5 6 7 8\n9 10 11 12', type: 'textarea', rows: 4 }
  ],
  run(inp, T) {
    const rows = T.lines(inp.mat).map(l => T.ints(l, 'Each row'));
    T.check(rows.length > 0, 'Type at least one row.');
    const r = rows.length, c = rows[0].length;
    T.check(rows.every(row => row.length === c), 'Every row needs the same number of values.');
    T.check(r <= 6 && c <= 6, 'Keep the matrix at 6 x 6 or smaller so the steps stay readable.');

    const frames = [];
    const done = new Set();
    const out = [];
    let top = 0, bottom = r - 1, left = 0, right = c - 1;

    function table(cur) {
      const cls = {};
      for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) {
        if (done.has(i + ',' + j)) cls[i + ',' + j] = 'dim';
        else if (i >= top && i <= bottom && j >= left && j <= right) cls[i + ',' + j] = 'win';
      }
      if (cur) cls[cur] = 'cur';
      return { title: 'mat (teal = inside the four boundaries)', rowLabels: T.range(r).map(String), colLabels: T.range(c).map(String), cells: rows.map(row => [...row]), cls };
    }
    const bounds = () => ({ top, bottom, left, right });
    const outArr = () => [{ label: 'out', values: out.length ? [...out] : ['-'] }];

    frames.push({
      note: `The four boundaries mark the part not printed yet: rows <code>top</code> = 0 to <code>bottom</code> = ${bottom}, columns <code>left</code> = 0 to <code>right</code> = ${right}. Each round prints its four sides and moves each boundary one step in.`,
      table: table(null), arrays: outArr(), vars: bounds()
    });

    function visit(i, j, side) {
      out.push(rows[i][j]);
      done.add(i + ',' + j);
      frames.push({
        note: `${side}: <code>mat[${i}][${j}]</code> = ${rows[i][j]} goes into <code>out</code>.`,
        table: table(i + ',' + j), arrays: outArr(), vars: bounds()
      });
    }
    function moved(msg) {
      frames.push({ note: msg, table: table(null), arrays: outArr(), vars: bounds() });
    }

    while (top <= bottom && left <= right) {
      for (let j = left; j <= right; j++) visit(top, j, `Side 1, top row ${top}, left to right`);
      top++;
      moved(`Row ${top - 1} is finished, so <code>top</code> becomes ${top}.`);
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
      note: `Now <code>top</code> &gt; <code>bottom</code> or <code>left</code> &gt; <code>right</code>, so nothing is left inside the boundaries. All ${r * c} numbers are in <code>out</code>: <b>${out.join(' ')}</b>.`,
      table: table(null), arrays: outArr(), vars: bounds(),
      done: true,
      result: out.join(' ')
    });
    return frames;
  }
});
