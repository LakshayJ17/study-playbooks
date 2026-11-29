TRACE.register('network-delay', {
  inputs: [
    { id: 'n', label: 'n (number of nodes, 1 to n)', value: '5' },
    { id: 'src', label: 'src (the node that sends the signal)', value: '1' },
    { id: 'edges', label: 'cables "u v w" (from u to v, takes w), one per line', value: '1 2 4\n1 3 1\n3 2 2\n2 4 1\n3 4 5\n4 5 3\n3 5 9', type: 'textarea', rows: 7 }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'n');
    T.check(n >= 1 && n <= 8, 'Use 1 to 8 nodes so the steps stay readable.');
    const src = T.int(inp.src, 'src');
    T.check(src >= 1 && src <= n, `src must be a node from 1 to ${n}.`);
    const lines = T.lines(inp.edges);
    T.check(lines.length <= 14, 'Use 14 cables or fewer.');
    const adj = T.range(n + 1).map(() => []);
    lines.forEach(l => {
      const p = T.ints(l, 'Each cable');
      T.check(p.length === 3, `"${l}" should be three numbers: u v w.`);
      T.check(p[0] >= 1 && p[0] <= n && p[1] >= 1 && p[1] <= n, `Nodes must be from 1 to ${n}.`);
      T.check(p[2] >= 1, 'Each time w must be at least 1.');
      adj[p[0]].push([p[1], p[2]]);
    });

    const INF = Infinity;
    const dist = Array(n + 1).fill(INF);
    dist[src] = 0;
    let heap = [[0, src]];
    const settled = new Set();
    const frames = [];
    const show = v => (v === INF ? '∞' : v);
    const cols = T.range(n).map(v => String(v + 1));
    function table(cls) {
      return { title: 'dist[v] = earliest known time at node v', rowLabels: ['dist'], colLabels: cols, cells: [dist.slice(1).map(show)], cls: cls || {} };
    }
    function heapArr(hl) {
      const sorted = [...heap].sort((x, y) => x[0] - y[0] || x[1] - y[1]);
      return { label: 'heap (time, node), shown smallest first', values: sorted.map(([d, u]) => `(${d}, ${u})`), idx: false, cls: hl || {} };
    }

    frames.push({
      note: `The signal starts at node ${src} at time 0, so dist[${src}] = 0 and every other dist is ∞ (not reached yet). The heap holds (time, node) pairs and always hands out the smallest time first.`,
      arrays: [heapArr({ 0: 'cur' })],
      table: table({ ['0,' + (src - 1)]: 'ok' }),
      vars: { src }
    });

    while (heap.length) {
      heap.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
      const [d, u] = heap.shift();
      if (d > dist[u]) {
        frames.push({
          note: `Take (${d}, ${u}) out of the heap. But dist[${u}] is already ${dist[u]}, smaller than ${d}: this is an old entry, so skip it.`,
          arrays: [heapArr()],
          table: table({ ['0,' + (u - 1)]: 'dim' }),
          vars: { d, u, 'dist[u]': dist[u] }
        });
        continue;
      }
      settled.add(u);
      const parts = [];
      const cls = {};
      settled.forEach(x => { cls['0,' + (x - 1)] = 'dim'; });
      cls['0,' + (u - 1)] = 'cur';
      for (const [v, w] of adj[u]) {
        if (d + w < dist[v]) {
          parts.push(`to ${v}: ${d} + ${w} = ${d + w}, better than ${show(dist[v])}, so dist[${v}] = ${d + w}`);
          dist[v] = d + w;
          heap.push([dist[v], v]);
          cls['0,' + (v - 1)] = 'ok';
        } else {
          parts.push(`to ${v}: ${d} + ${w} = ${d + w}, not better than ${dist[v]}`);
        }
      }
      frames.push({
        note: (settled.size === 1
          ? `Take (${d}, ${u}): node ${u} is reached at time ${d}, and nothing can beat that, because every other entry in the heap has a time of at least ${d} and times only grow. `
          : `Take (${d}, ${u}): the smallest time in the heap, so node ${u} is final at time ${d}. `) +
          (parts.length ? `Try its cables: ${parts.join('; ')}.` : 'It has no cables going out.'),
        arrays: [heapArr()],
        table: table(cls),
        vars: { d, u }
      });
    }

    const reached = dist.slice(1).every(x => x < INF);
    const ans = reached ? Math.max(...dist.slice(1)) : -1;
    const fin = {};
    if (reached) fin['0,' + (dist.slice(1).indexOf(ans))] = 'ans';
    else dist.slice(1).forEach((x, k) => { if (x === INF) fin['0,' + k] = 'bad'; });
    frames.push({
      note: reached
        ? `The heap is empty, so every dist is final. The last node to get the signal gets it at time max(dist) = ${ans}. Print ${ans}.`
        : `The heap is empty, but some node still has dist ∞: no cable route leads there. Print -1.`,
      arrays: [heapArr()],
      table: table(fin),
      vars: { answer: ans },
      done: true,
      result: String(ans)
    });
    return frames;
  }
});
