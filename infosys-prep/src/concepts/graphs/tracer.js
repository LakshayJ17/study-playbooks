TRACE.register('graphs', {
  inputs: [
    { id: 'grid', label: 'grid (S start, E end, # wall, . open; one row per line)', value: 'S..#\n.#..\n...E', type: 'textarea', rows: 5 }
  ],
  run(inp, T) {
    const g = T.grid(inp.grid);
    T.check(g.length > 0, 'Type a grid, one row per line.');
    const R = g.length, C = g[0].length;
    T.check(g.every(row => row.length === C), 'Every row must have the same length.');
    T.check(R <= 8 && C <= 8, 'Use a grid of at most 8 rows and 8 columns.');
    let S = null, E = null;
    for (let r = 0; r < R; r++) {
      for (let c = 0; c < C; c++) {
        const ch = g[r][c];
        T.check(ch.length === 1 && '.#SE'.includes(ch), `Use only . # S E in the grid ("${ch}" is not allowed).`);
        if (ch === 'S') { T.check(!S, 'The grid needs exactly one S.'); S = [r, c]; }
        if (ch === 'E') { T.check(!E, 'The grid needs exactly one E.'); E = [r, c]; }
      }
    }
    T.check(S && E, 'The grid needs one S (start) and one E (end).');

    const key = (r, c) => r + ',' + c;
    const dist = Array.from({ length: R }, () => Array(C).fill(-1));
    const par = {};
    dist[S[0]][S[1]] = 0;
    const q = [[S[0], S[1]]];
    let head = 0;
    const dr = [-1, 1, 0, 0], dc = [0, 0, -1, 1];
    const frames = [];

    const view = (cur, fresh, path) => {
      const cells = [], cls = {};
      for (let r = 0; r < R; r++) {
        const row = [];
        for (let c = 0; c < C; c++) {
          const ch = g[r][c];
          if (ch === '#') { row.push('#'); cls[key(r, c)] = 'dim'; }
          else if (dist[r][c] >= 0) {
            row.push((ch === 'S' ? 'S ' : ch === 'E' ? 'E ' : '') + dist[r][c]);
            cls[key(r, c)] = 'win';
          } else {
            row.push(ch === 'E' ? 'E' : '');
            if (ch === 'E') cls[key(r, c)] = 'cmp';
          }
        }
        cells.push(row);
      }
      (fresh || []).forEach(([r, c]) => { cls[key(r, c)] = 'ok'; });
      if (cur) cls[key(cur[0], cur[1])] = 'cur';
      (path || []).forEach(k => { cls[k] = 'ans'; });
      return { title: 'dist (steps from S; blank = -1, not visited yet)', rowLabels: T.range(R).map(String), colLabels: T.range(C).map(String), cells, cls };
    };
    const qView = () => ({
      label: 'q (queue, front first)',
      values: q.length > head ? q.slice(head).map(([r, c]) => `(${r},${c})`) : ['empty'],
      idx: false
    });
    frames.push({
      note: `BFS starts at S, cell (sr,sc) = (${S[0]},${S[1]}). dist[${S[0]}][${S[1]}] = 0 and S goes into the queue q. Every other cell has dist -1, which means "not visited yet". BFS explores in rings: every cell 1 step away, then every cell 2 steps away, and so on. Cells are written as (row,column).`,
      table: view(null, [S]),
      arrays: [qView()],
      vars: { sr: S[0], sc: S[1], er: E[0], ec: E[1] }
    });

    let found = false;
    while (head < q.length) {
      const [r, c] = q[head++];
      const d = dist[r][c];
      if (r === E[0] && c === E[1]) {
        found = true;
        frames.push({
          note: `Take (${r},${c}) from the front of q. This is E (r == er and c == ec), so the code stops the loop with break. dist[${r}][${c}] = ${d}.`,
          table: view([r, c], []),
          arrays: [qView()],
          vars: { r, c, 'dist[r][c]': d }
        });
        break;
      }
      const fresh = [];
      for (let k = 0; k < 4; k++) {
        const nr = r + dr[k], nc = c + dc[k];
        if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
        if (g[nr][nc] === '#' || dist[nr][nc] !== -1) continue;
        dist[nr][nc] = d + 1;
        par[key(nr, nc)] = key(r, c);
        q.push([nr, nc]);
        fresh.push([nr, nc]);
      }
      const cellNames = fresh.map(([a, b]) => `(${a},${b})`);
      const names = cellNames.length > 1 ? cellNames.slice(0, -1).join(', ') + ' and ' + cellNames[cellNames.length - 1] : cellNames.join('');
      let note = `Take (${r},${c}) from the front of q. dist[${r}][${c}] = ${d}. `;
      note += fresh.length
        ? `Its open neighbour${fresh.length === 1 ? '' : 's'} with dist -1, ${names}, get${fresh.length === 1 ? 's' : ''} dist = ${d} + 1 = ${d + 1} and join${fresh.length === 1 ? 's' : ''} the back of q.`
        : 'It has no open neighbour with dist -1, so nothing joins q.';
      if (fresh.some(([a, b]) => a === E[0] && b === E[1])) note += ' E now has a distance, but the loop only stops when E reaches the front of q.';
      frames.push({ note, table: view([r, c], fresh), arrays: [qView()], vars: { r, c, 'dist[r][c]': d } });
    }

    if (found) {
      const path = [];
      let k = key(E[0], E[1]);
      while (k) { path.push(k); k = par[k]; }
      const de = dist[E[0]][E[1]];
      frames.push({
        note: `The code prints dist[er][ec] = ${de}. That is the fewest steps: BFS hands out distances ring by ring (every distance-${de - 1} cell joins the queue before any distance-${de} cell), so the first distance a cell gets is always its shortest. The shortest route is shown in strong green.`,
        table: view(null, [], path),
        arrays: [qView()],
        vars: { 'dist[er][ec]': de },
        done: true,
        result: String(de)
      });
    } else {
      frames.push({
        note: 'q is empty and E was never reached, so dist[er][ec] is still -1. Walls block every route, and the code prints -1.',
        table: view(null, []),
        arrays: [qView()],
        vars: { 'dist[er][ec]': -1 },
        done: true,
        result: '-1'
      });
    }
    return frames;
  }
});
