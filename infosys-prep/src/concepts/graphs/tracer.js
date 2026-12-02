TRACE.register('graphs', {
  inputs: [
    { id: 'grid', label: 'grid (S start, E end, # wall, . open; one row per line)', value: 'S..#\n.#..\n...E', type: 'textarea', rows: 5 }
  ],
  run(inp, T) {
    const grid = T.grid(inp.grid);
    T.check(grid.length > 0, 'Type a grid, one row per line.');
    const rows = grid.length, cols = grid[0].length;
    T.check(grid.every(line => line.length === cols), 'Every row must have the same length.');
    T.check(rows <= 8 && cols <= 8, 'Use a grid of at most 8 rows and 8 columns.');
    let start = null, end = null;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const ch = grid[row][col];
        T.check(ch.length === 1 && '.#SE'.includes(ch), `Use only . # S E in the grid ("${ch}" is not allowed).`);
        if (ch === 'S') { T.check(!start, 'The grid needs exactly one S.'); start = [row, col]; }
        if (ch === 'E') { T.check(!end, 'The grid needs exactly one E.'); end = [row, col]; }
      }
    }
    T.check(start && end, 'The grid needs one S (start) and one E (end).');

    const key = (row, col) => row + ',' + col;
    const steps = Array.from({ length: rows }, () => Array(cols).fill(-1));   // -1 = not visited yet
    const cameFrom = {};               // cell -> the cell it was reached from (to draw the route at the end)
    steps[start[0]][start[1]] = 0;
    const queue = [[start[0], start[1]]];
    let front = 0;                     // queue[front] is the next cell to take out
    const moves = [[-1, 0], [1, 0], [0, -1], [0, 1]];   // up, down, left, right
    const frames = [];

    const view = (current, fresh, route) => {
      const cells = [], cls = {};
      for (let row = 0; row < rows; row++) {
        const line = [];
        for (let col = 0; col < cols; col++) {
          const ch = grid[row][col];
          if (ch === '#') { line.push('#'); cls[key(row, col)] = 'dim'; }
          else if (steps[row][col] >= 0) {
            line.push((ch === 'S' ? 'S ' : ch === 'E' ? 'E ' : '') + steps[row][col]);
            cls[key(row, col)] = 'win';
          } else {
            line.push(ch === 'E' ? 'E' : '');
            if (ch === 'E') cls[key(row, col)] = 'cmp';
          }
        }
        cells.push(line);
      }
      (fresh || []).forEach(([row, col]) => { cls[key(row, col)] = 'ok'; });
      if (current) cls[key(current[0], current[1])] = 'cur';
      (route || []).forEach(k => { cls[k] = 'ans'; });
      return { title: 'steps (fewest steps from S; blank = -1, not visited yet)', rowLabels: T.range(rows).map(String), colLabels: T.range(cols).map(String), cells, cls };
    };
    const queueView = () => ({
      label: 'queue (front first)',
      values: queue.length > front ? queue.slice(front).map(([row, col]) => `(${row},${col})`) : ['empty'],
      idx: false
    });
    frames.push({
      note: `BFS starts at S, cell (${start[0]},${start[1]}). steps[${start[0]}][${start[1]}] = 0 and S goes into the queue. Every other cell has steps -1, which means "not visited yet". BFS explores in rings: every cell 1 step away, then every cell 2 steps away, and so on. Cells are written as (row,column).`,
      table: view(null, [start]),
      arrays: [queueView()],
      vars: { start_row: start[0], start_col: start[1], end_row: end[0], end_col: end[1] }
    });

    let found = false;
    while (front < queue.length) {
      const [row, col] = queue[front++];
      const here = steps[row][col];
      if (row === end[0] && col === end[1]) {
        found = true;
        frames.push({
          note: `Take (${row},${col}) from the front of the queue. This is E, so the code stops the loop with break. steps[${row}][${col}] = ${here}.`,
          table: view([row, col], []),
          arrays: [queueView()],
          vars: { row, col, 'steps[row][col]': here }
        });
        break;
      }
      const fresh = [];
      for (const [rowChange, colChange] of moves) {
        const nextRow = row + rowChange, nextCol = col + colChange;
        if (nextRow < 0 || nextRow >= rows || nextCol < 0 || nextCol >= cols) continue;   // outside the grid
        if (grid[nextRow][nextCol] === '#' || steps[nextRow][nextCol] !== -1) continue;   // wall, or visited
        steps[nextRow][nextCol] = here + 1;
        cameFrom[key(nextRow, nextCol)] = key(row, col);
        queue.push([nextRow, nextCol]);
        fresh.push([nextRow, nextCol]);
      }
      const cellNames = fresh.map(([r2, c2]) => `(${r2},${c2})`);
      const names = cellNames.length > 1 ? cellNames.slice(0, -1).join(', ') + ' and ' + cellNames[cellNames.length - 1] : cellNames.join('');
      let note = `Take (${row},${col}) from the front of the queue. steps[${row}][${col}] = ${here}. `;
      note += fresh.length
        ? `Its open neighbour${fresh.length === 1 ? '' : 's'} not visited yet, ${names}, get${fresh.length === 1 ? 's' : ''} steps = ${here} + 1 = ${here + 1} and join${fresh.length === 1 ? 's' : ''} the back of the queue.`
        : 'It has no open neighbour that is still unvisited, so nothing joins the queue.';
      if (fresh.some(([r2, c2]) => r2 === end[0] && c2 === end[1])) note += ' E now has a step count, but the loop only stops when E reaches the front of the queue.';
      frames.push({ note, table: view([row, col], fresh), arrays: [queueView()], vars: { row, col, 'steps[row][col]': here } });
    }

    if (found) {
      const route = [];
      let cell = key(end[0], end[1]);
      while (cell) { route.push(cell); cell = cameFrom[cell]; }
      const answer = steps[end[0]][end[1]];
      frames.push({
        note: `The code prints steps[end_row][end_col] = ${answer}. That is the fewest steps: BFS hands out counts ring by ring (every ${answer - 1}-step cell joins the queue before any ${answer}-step cell), so the first count a cell gets is always its smallest. The shortest route is shown in strong green.`,
        table: view(null, [], route),
        arrays: [queueView()],
        vars: { 'steps[end_row][end_col]': answer },
        done: true,
        result: String(answer)
      });
    } else {
      frames.push({
        note: 'The queue is empty and E was never reached, so steps[end_row][end_col] is still -1. Walls block every route, and the code prints -1.',
        table: view(null, []),
        arrays: [queueView()],
        vars: { 'steps[end_row][end_col]': -1 },
        done: true,
        result: '-1'
      });
    }
    return frames;
  }
});
