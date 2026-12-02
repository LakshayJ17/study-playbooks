TRACE.register('rotting-oranges', {
  inputs: [
    { id: 'grid', label: 'grid (one row per line: 0 = empty, 1 = fresh, 2 = rotten)', value: '2 1 1 0 1\n1 0 1 1 1\n0 1 1 1 2', type: 'textarea', rows: 4 }
  ],
  run(inp, T) {
    const lines = T.grid(inp.grid);
    T.check(lines.length > 0, 'Type at least one row.');
    const cols = lines[0].length;
    T.check(lines.every(line => line.length === cols), 'Every row needs the same number of cells.');
    T.check(lines.every(line => line.every(ch => ch === '0' || ch === '1' || ch === '2')), 'Use only 0 (empty), 1 (fresh) and 2 (rotten).');
    T.check(lines.length <= 8 && cols <= 8, 'Keep the grid at 8 x 8 or smaller so the steps stay readable.');

    const rows = lines.length;
    const grid = lines.map(line => line.map(Number));
    const done = grid.map(line => line.map(() => false));   // rotten and already spread
    const steps = [[-1, 0], [1, 0], [0, -1], [0, 1]];   // up, down, left, right
    const frames = [];
    const name = ([row, col]) => `(${row}, ${col})`;
    const place = ([row, col]) => `row ${row}, column ${col}`;

    function table(cur, queue, stuck) {
      const cls = {};
      for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
        if (grid[row][col] === 0) cls[row + ',' + col] = 'dim';
        else if (done[row][col]) cls[row + ',' + col] = 'bad';
        else if (stuck && grid[row][col] === 1) cls[row + ',' + col] = 'cur';
      }
      queue.forEach(([row, col]) => { cls[row + ',' + col] = 'win'; });
      if (cur) cls[cur[0] + ',' + cur[1]] = 'cur';
      return {
        title: 'grid',
        rowLabels: T.range(rows).map(String),
        colLabels: T.range(cols).map(String),
        cells: grid.map(line => [...line]),
        cls
      };
    }
    const queueArr = queue => ({ label: 'queue (front on the left)', values: queue.map(name), idx: false });

    let queue = [];
    let fresh = 0;
    for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
      if (grid[row][col] === 2) queue.push([row, col]);
      else if (grid[row][col] === 1) fresh++;
    }
    const startRotten = queue.length;
    frames.push({
      note: `The crate has ${rows} row${rows === 1 ? '' : 's'} and ${cols} column${cols === 1 ? '' : 's'}: 0 is an empty spot, 1 a fresh orange, 2 a rotten one. Every minute, each rotten orange rots the fresh oranges up, down, left and right of it, and we want the fewest minutes until none is fresh. ` +
        `Scan the grid once. Every rotten orange goes into the queue now (teal): ${queue.length ? queue.map(place).join('; ') : 'there are none'}. ` +
        `They all start spreading together. Count the fresh oranges: fresh = <b>${fresh}</b>.`,
      table: table(null, queue),
      arrays: [queueArr(queue)],
      vars: { rows, cols, minutes: 0, fresh }
    });

    let minutes = 0;
    while (queue.length && fresh > 0) {
      minutes++;
      const size = queue.length;
      frames.push({
        note: `<b>Minute ${minutes} begins</b> (minutes = ${minutes}). The queue holds len(queue) = ${size} rotten orange${size === 1 ? '' : 's'}: the one${size === 1 ? '' : 's'} that rotted most recently. Only ${size === 1 ? 'this one spreads' : `these ${size} spread`} in this minute; oranges that rot now must wait for the next minute.`,
        table: table(null, queue),
        arrays: [queueArr(queue)],
        vars: { minutes, fresh, 'len(queue)': size }
      });
      for (let s = 0; s < size; s++) {
        const cell = queue.shift();
        const [row, col] = cell;
        const rotted = [], rottedPlaces = [];
        for (const [stepRow, stepCol] of steps) {
          const nearRow = row + stepRow, nearCol = col + stepCol;
          if (nearRow >= 0 && nearRow < rows && nearCol >= 0 && nearCol < cols && grid[nearRow][nearCol] === 1) {
            grid[nearRow][nearCol] = 2;
            fresh--;
            queue.push([nearRow, nearCol]);
            rotted.push(name([nearRow, nearCol]));
            rottedPlaces.push(place([nearRow, nearCol]));
          }
        }
        frames.push({
          note: `Take the rotten orange at ${place(cell)} from the front of the queue (amber) and look up, down, left and right. ` +
            (rotted.length
              ? `${rotted.length === 1 ? 'A fresh orange touches it' : rotted.length + ' fresh oranges touch it'}, at ${rottedPlaces.join('; ')}. ${rotted.length === 1 ? 'It rots' : 'They rot'} now (1 becomes 2) and ${rotted.length === 1 ? 'joins' : 'join'} the back of the queue. fresh = ${fresh}.`
              : 'No fresh orange touches it, so nothing new rots.'),
          table: table(cell, queue),
          arrays: [queueArr(queue)],
          vars: { minutes, fresh }
        });
        done[row][col] = true;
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
