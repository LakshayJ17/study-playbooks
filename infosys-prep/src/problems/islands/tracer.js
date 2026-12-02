TRACE.register('islands', {
  inputs: [
    { id: 'grid', label: 'grid (one row per line, 1 = land, 0 = water)', value: '11000\n11000\n00100\n00011', type: 'textarea', rows: 5 }
  ],
  run(inp, T) {
    const grid = T.grid(inp.grid);
    T.check(grid.length > 0, 'Type at least one row.');
    const cols = grid[0].length;
    T.check(grid.every(line => line.length === cols), 'Every row needs the same number of cells.');
    T.check(grid.every(line => line.every(ch => ch === '0' || ch === '1')), 'Use only 0 (water) and 1 (land).');
    T.check(grid.length <= 8 && cols <= 8, 'Keep the grid at 8 x 8 or smaller so the steps stay readable.');

    const rows = grid.length;
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const show = grid.map(line => line.map(ch => ch));    // what each cell displays
    const island = grid.map(line => line.map(() => null)); // island letter once visited
    const frames = [];
    const moves = [[-1, 0], [1, 0], [0, -1], [0, 1]];       // up, down, left, right
    let islands = 0;
    const showQueue = queue => queue.length ? queue.map(([row, col]) => `(${row},${col})`).join(' ') : 'empty';

    function table(current, queue, done) {
      const cls = {};
      for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
        if (island[row][col] != null) cls[row + ',' + col] = done && island[row][col] === done ? 'ok' : 'dim';
      }
      (queue || []).forEach(([row, col]) => { cls[row + ',' + col] = 'win'; });
      if (current) cls[current[0] + ',' + current[1]] = 'cur';
      return {
        title: 'grid',
        rowLabels: T.range(rows).map(String),
        colLabels: T.range(cols).map(String),
        cells: show.map(line => [...line]),
        cls
      };
    }

    frames.push({
      note: `The grid has ${rows} row${rows === 1 ? '' : 's'} and ${cols} column${cols === 1 ? '' : 's'}. 1 is land and 0 is water. Land cells that touch up, down, left or right form one island, and we want to count the islands. A cell is written (row, column), counting from 0. We scan row by row. When we find land that no search has reached, a new island starts. The code sinks every visited cell (it writes '0'); the player writes the island's letter instead, so you can see which island each cell joined.`,
      table: table(null),
      vars: { islands }
    });

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (grid[row][col] !== '1' || island[row][col] != null) continue;
        const name = letters[islands % 26];
        islands++;
        island[row][col] = name;
        show[row][col] = name;
        const queue = [[row, col]];
        frames.push({
          note: `The scan reaches (${row}, ${col}). It is land that no search has reached, so it starts a new island, ${name}: islands = ${islands}. We sink it (shown as ${name}) and put it in the queue, so that we can spread from it to the rest of its island. Teal cells are waiting in the queue.`,
          table: table(null, queue),
          vars: { row, col, islands, queue: showQueue(queue) }
        });
        while (queue.length) {
          const [cellRow, cellCol] = queue.shift();
          const added = [];
          for (const [stepRow, stepCol] of moves) {
            const nextRow = cellRow + stepRow, nextCol = cellCol + stepCol;
            if (nextRow >= 0 && nextRow < rows && nextCol >= 0 && nextCol < cols && grid[nextRow][nextCol] === '1' && island[nextRow][nextCol] == null) {
              island[nextRow][nextCol] = name;
              show[nextRow][nextCol] = name;
              queue.push([nextRow, nextCol]);
              added.push(`(${nextRow}, ${nextCol})`);
            }
          }
          frames.push({
            note: `We take (${cellRow}, ${cellCol}) out of the front of the queue and look at its neighbours up, down, left and right. ` +
              (added.length ? `There is land not yet sunk at ${added.join(', ')}. It belongs to the same island, so we sink ${added.length === 1 ? 'it' : 'them'} now (shown as ${name}) and add ${added.length === 1 ? 'it' : 'them'} to the back of the queue.` : 'Every neighbour is water, off the grid, or already sunk, so nothing is added.'),
            table: table([cellRow, cellCol], queue),
            vars: { row, col, islands, 'taken out': `(${cellRow},${cellCol})`, queue: showQueue(queue) }
          });
        }
        frames.push({
          note: `The queue is empty, so every cell of island ${name} is sunk (green). The scan will skip these cells from now on. We continue scanning after (${row}, ${col}).`,
          table: table(null, [], name),
          vars: { row, col, islands }
        });
      }
    }

    frames.push({
      note: `The scan has passed the last cell. It found unsunk land ${islands} time${islands === 1 ? '' : 's'}, and each time a whole island was sunk, so there ${islands === 1 ? 'is' : 'are'} <b>${islands}</b> island${islands === 1 ? '' : 's'}.`,
      table: table(null),
      vars: { islands },
      done: true,
      result: String(islands)
    });
    return frames;
  }
});
