TRACE.register('islands', {
  inputs: [
    { id: 'grid', label: 'grid (one row per line, 1 = land, 0 = water)', value: '11000\n11000\n00100\n00011', type: 'textarea', rows: 5 }
  ],
  run(inp, T) {
    const g = T.grid(inp.grid);
    T.check(g.length > 0, 'Type at least one row.');
    const C = g[0].length;
    T.check(g.every(row => row.length === C), 'Every row needs the same number of cells.');
    T.check(g.every(row => row.every(ch => ch === '0' || ch === '1')), 'Use only 0 (water) and 1 (land).');
    T.check(g.length <= 8 && C <= 8, 'Keep the grid at 8 x 8 or smaller so the steps stay readable.');

    const R = g.length;
    const names = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const show = g.map(row => row.map(ch => ch));   // what each cell displays
    const label = g.map(row => row.map(() => null)); // island letter once visited
    const frames = [];
    const dr = [-1, 1, 0, 0], dc = [0, 0, -1, 1];
    let islands = 0;
    const showQ = q => q.length ? q.map(([a, b]) => `(${a},${b})`).join(' ') : 'empty';

    function table(cur, queue, done) {
      const cls = {};
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        if (label[r][c] != null) cls[r + ',' + c] = done && label[r][c] === done ? 'ok' : 'dim';
      }
      (queue || []).forEach(([r, c]) => { cls[r + ',' + c] = 'win'; });
      if (cur) cls[cur[0] + ',' + cur[1]] = 'cur';
      return {
        title: 'grid',
        rowLabels: T.range(R).map(String),
        colLabels: T.range(C).map(String),
        cells: show.map(row => [...row]),
        cls
      };
    }

    frames.push({
      note: 'Scan the grid row by row with <code>r</code> and <code>c</code>. 1 is land, 0 is water. When we find land that has not been visited, we start a new island. The code sinks every visited cell (it writes <code>\'0\'</code>); the player writes the island\'s letter instead, so you can see which island each cell joined.',
      table: table(null),
      vars: { islands }
    });

    for (let r = 0; r < R; r++) {
      for (let c = 0; c < C; c++) {
        if (g[r][c] !== '1' || label[r][c] != null) continue;
        const name = names[islands % 26];
        islands++;
        label[r][c] = name;
        show[r][c] = name;
        const queue = [[r, c]];
        frames.push({
          note: `Cell (${r}, ${c}) is land that no search has reached. New island ${name}: <code>islands</code> = ${islands}. Sink it (shown as ${name}) and put it in the queue (teal = waiting in the queue).`,
          table: table(null, queue),
          vars: { r, c, islands, queue: showQ(queue) }
        });
        while (queue.length) {
          const [cr, cc] = queue.shift();
          const added = [];
          for (let k = 0; k < 4; k++) {
            const nr = cr + dr[k], nc = cc + dc[k];
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && g[nr][nc] === '1' && label[nr][nc] == null) {
              label[nr][nc] = name;
              show[nr][nc] = name;
              queue.push([nr, nc]);
              added.push(`(${nr}, ${nc})`);
            }
          }
          frames.push({
            note: `Take (${cr}, ${cc}) out of the queue and look up, down, left, right. ` +
              (added.length ? `New land at ${added.join(', ')}: sink ${added.length === 1 ? 'it' : 'them'} (shown as ${name}) and add to the queue.` : 'No new land next to it.'),
            table: table([cr, cc], queue),
            vars: { r, c, islands, cr, cc, queue: showQ(queue) }
          });
        }
        frames.push({
          note: `The queue is empty, so island ${name} is complete (green). Continue scanning after (${r}, ${c}).`,
          table: table(null, [], name),
          vars: { r, c, islands }
        });
      }
    }

    frames.push({
      note: `The scan reached the last cell. We started ${islands} search${islands === 1 ? '' : 'es'}, so there ${islands === 1 ? 'is' : 'are'} ${islands} island${islands === 1 ? '' : 's'}.`,
      table: table(null),
      vars: { islands },
      done: true,
      result: String(islands)
    });
    return frames;
  }
});
