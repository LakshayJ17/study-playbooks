TRACE.register('rotting-oranges', {
  inputs: [
    { id: 'grid', label: 'grid (one row per line: 0 = empty, 1 = fresh, 2 = rotten)', value: '2 1 1 0 1\n1 0 1 1 1\n0 1 1 1 2', type: 'textarea', rows: 4 }
  ],
  run(inp, T) {
    const g = T.grid(inp.grid);
    T.check(g.length > 0, 'Type at least one row.');
    const C = g[0].length;
    T.check(g.every(row => row.length === C), 'Every row needs the same number of cells.');
    T.check(g.every(row => row.every(ch => ch === '0' || ch === '1' || ch === '2')), 'Use only 0 (empty), 1 (fresh) and 2 (rotten).');
    T.check(g.length <= 8 && C <= 8, 'Keep the grid at 8 x 8 or smaller so the steps stay readable.');

    const R = g.length;
    const grid = g.map(row => row.map(Number));
    const done = grid.map(row => row.map(() => false));   // rotten and already spread
    const dr = [-1, 1, 0, 0], dc = [0, 0, -1, 1];
    const frames = [];
    const name = ([r, c]) => `(${r}, ${c})`;

    function table(cur, queue, stuck) {
      const cls = {};
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        if (grid[r][c] === 0) cls[r + ',' + c] = 'dim';
        else if (done[r][c]) cls[r + ',' + c] = 'bad';
        else if (stuck && grid[r][c] === 1) cls[r + ',' + c] = 'cur';
      }
      queue.forEach(([r, c]) => { cls[r + ',' + c] = 'win'; });
      if (cur) cls[cur[0] + ',' + cur[1]] = 'cur';
      return {
        title: 'grid',
        rowLabels: T.range(R).map(String),
        colLabels: T.range(C).map(String),
        cells: grid.map(row => [...row]),
        cls
      };
    }
    const queueArr = queue => ({ label: 'queue (front on the left)', values: queue.map(name), idx: false });

    let queue = [];
    let fresh = 0;
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      if (grid[r][c] === 2) queue.push([r, c]);
      else if (grid[r][c] === 1) fresh++;
    }
    const startRotten = queue.length;
    frames.push({
      note: `Scan the grid once. Every rotten orange (2) goes into the queue now (teal): ${queue.length ? queue.map(name).join(', ') : 'there are none'}. ` +
        `They all start spreading together, which is what "multi-source" means. Count the fresh oranges (1): fresh = <b>${fresh}</b>.`,
      table: table(null, queue),
      arrays: [queueArr(queue)],
      vars: { R, C, minutes: 0, fresh }
    });

    let minutes = 0;
    while (queue.length && fresh > 0) {
      minutes++;
      const size = queue.length;
      frames.push({
        note: `<b>Minute ${minutes} begins</b> (minutes = ${minutes}). The queue holds len(queue) = ${size} rotten orange${size === 1 ? '' : 's'}. Only ${size === 1 ? 'this one spreads' : `these ${size} spread`} in this minute; oranges that rot now must wait for the next minute.`,
        table: table(null, queue),
        arrays: [queueArr(queue)],
        vars: { minutes, fresh, 'len(queue)': size }
      });
      for (let s = 0; s < size; s++) {
        const cell = queue.shift();
        const [r, c] = cell;
        const rotted = [];
        for (let k = 0; k < 4; k++) {
          const nr = r + dr[k], nc = c + dc[k];
          if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 1) {
            grid[nr][nc] = 2;
            fresh--;
            queue.push([nr, nc]);
            rotted.push(name([nr, nc]));
          }
        }
        frames.push({
          note: `Take (r, c) = ${name(cell)} from the front (amber) and look up, down, left and right. ` +
            (rotted.length
              ? `Fresh orange${rotted.length === 1 ? '' : 's'} at ${rotted.join(', ')}: ${rotted.length === 1 ? 'it rots' : 'they rot'} now (1 becomes 2) and ${rotted.length === 1 ? 'joins' : 'join'} the back of the queue. fresh = ${fresh}.`
              : 'No fresh orange next to it, so nothing new rots.'),
          table: table(cell, queue),
          arrays: [queueArr(queue)],
          vars: { minutes, fresh }
        });
        done[r][c] = true;
      }
    }

    if (fresh > 0) {
      frames.push({
        note: `The queue is empty, but ${fresh} fresh orange${fresh === 1 ? ' is' : 's are'} still left (amber). ` +
          (startRotten === 0 ? 'There was no rotten orange to start the rot, ' : `Empty cells cut ${fresh === 1 ? 'it' : 'them'} off from every rotten orange, `) +
          `so ${fresh === 1 ? 'it' : 'they'} can never rot. The answer is <b>-1</b>.`,
        table: table(null, [], true),
        arrays: [queueArr([])],
        vars: { minutes, fresh },
        done: true,
        result: '-1'
      });
    } else {
      frames.push({
        note: minutes === 0
          ? 'There are no fresh oranges at all, so no time is needed. The answer is <b>0</b>.'
          : `No fresh orange is left after minute ${minutes}, so we stop. (The oranges still in the queue have nothing left to spread to.) The answer is <b>${minutes}</b>.`,
        table: table(null, queue),
        arrays: [queueArr(queue)],
        vars: { minutes, fresh: 0 },
        done: true,
        result: String(minutes)
      });
    }
    return frames;
  }
});
