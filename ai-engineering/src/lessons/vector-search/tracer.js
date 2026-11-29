TRACE.register('vector-search', {
  inputs: [
    { id: 'clusters', label: 'Clusters (one per line, points separated by commas)', type: 'textarea', rows: 3, value: '1 1, 2 1, 3 4\n8 1, 9 3, 10 2\n2 8, 4 9, 3 10' },
    { id: 'q', label: 'Query point', value: '4 6' },
    { id: 'nprobe', label: 'Clusters to search (nprobe)', value: '1' }
  ],
  run(inp, T) {
    const lines = T.lines(inp.clusters);
    T.check(lines.length >= 1, 'Type at least one cluster: points like "1 1, 2 1" on one line.');
    T.check(lines.length <= 5, 'Use 5 clusters or fewer so the steps stay readable.');
    const names = 'ABCDE';
    const clusters = lines.map((line, c) => {
      const pts = line.split(',').map(s => s.trim()).filter(Boolean).map(s => T.nums(s, `a point in cluster ${names[c]}`));
      T.check(pts.length >= 1 && pts.length <= 5, `Cluster ${names[c]} needs 1 to 5 points.`);
      return pts;
    });
    const q = T.nums(inp.q, 'The query point');
    const dim = q.length;
    T.check(dim <= 4, 'Use points with 4 numbers or fewer.');
    clusters.forEach((pts, c) => pts.forEach(p => T.check(p.length === dim,
      `Every point needs ${dim} numbers, like the query. Check cluster ${names[c]}.`)));
    const nprobe = T.int(inp.nprobe, 'nprobe');
    T.check(nprobe >= 1 && nprobe <= clusters.length, `nprobe must be between 1 and ${clusters.length}, the number of clusters.`);

    const sq = (a, b) => a.reduce((s, x, i) => s + (x - b[i]) * (x - b[i]), 0);
    const show = p => `(${p.map(x => T.r(x)).join(', ')})`;
    const working = (a, b) => a.map((x, i) => `(${T.r(x)} - ${T.r(b[i])})²`).join(' + ') +
      (a.length > 1 ? ' = ' + a.map((x, i) => T.r((x - b[i]) * (x - b[i]))).join(' + ') : '');
    const cents = clusters.map(pts => T.range(dim).map(d => pts.reduce((s, p) => s + p[d], 0) / pts.length));
    const width = Math.max(...clusters.map(p => p.length));
    const table = cls => ({
      title: 'the index: clusters and their centroids',
      rowLabels: clusters.map((_, c) => names[c]),
      colLabels: [...T.range(width).map(j => `point ${j + 1}`), 'centroid'],
      cells: clusters.map((pts, c) => [...T.range(width).map(j => pts[j] ? show(pts[j]) : ''), show(cents[c])]),
      cls
    });
    const total = clusters.reduce((s, p) => s + p.length, 0);
    const frames = [];
    frames.push({
      note: `The index was built ahead of time: ${total} points in ${clusters.length} clusters. Each <b>centroid</b> is the average of its cluster's points, for example cluster A: ${show(cents[0])}. The query is ${show(q)}.`,
      table: table({}),
      vars: { query: show(q), nprobe }
    });

    let calcs = 0;
    const cd = [];
    cents.forEach((c, i) => {
      cd.push(sq(q, c));
      calcs++;
      frames.push({
        note: `Compare the query with centroid ${names[i]}: ${working(q, c)} = <b>${T.r(cd[i])}</b>.` +
          (i === 0 ? ' We keep the squared distance: the square root would not change which is closer, so we skip it.' : ''),
        table: table({ [`${i},${width}`]: 'cur' }),
        bars: { label: 'squared distance to each centroid (shorter = closer)', items: cd.map((d, j) => ({ k: `centroid ${names[j]}`, v: T.r(d), show: String(T.r(d)), cls: j === i ? 'cur' : '' })) },
        vars: { 'distance calculations': calcs }
      });
    });

    const order = T.range(cents.length).sort((a, b) => cd[a] - cd[b] || a - b);
    const chosen = order.slice(0, nprobe);
    const dimCls = {};
    clusters.forEach((pts, c) => { if (!chosen.includes(c)) T.range(width + 1).forEach(j => { dimCls[`${c},${j}`] = 'dim'; }); });
    frames.push({
      note: `Closest centroid${nprobe > 1 ? 's' : ''}: <b>${chosen.map(c => names[c]).join(', ')}</b>. With nprobe = ${nprobe} we only open ${nprobe === 1 ? 'that cluster' : 'those clusters'} and skip the rest. This is the shortcut: most points are never looked at.`,
      table: table(dimCls),
      bars: { label: 'centroids ranked (blue = searched)', items: order.map(c => ({ k: `centroid ${names[c]}`, v: T.r(cd[c]), show: String(T.r(cd[c])), cls: chosen.includes(c) ? 'win' : 'dim' })) },
      vars: { 'distance calculations': calcs }
    });

    let best = null;
    chosen.forEach(c => clusters[c].forEach((p, j) => {
      const d = sq(q, p);
      calcs++;
      const better = !best || d < best.d;
      if (better) best = { c, j, d, p };
      const cls = Object.assign({}, dimCls, { [`${best.c},${best.j}`]: 'win' });
      cls[`${c},${j}`] = better ? 'win' : 'cur';
      frames.push({
        note: `Point ${show(p)} in cluster ${names[c]}: ${working(q, p)} = <b>${T.r(d)}</b>. ` +
          (better ? 'That is the closest so far.' : `Not closer than ${show(best.p)} (${T.r(best.d)}).`),
        table: table(cls),
        vars: { 'distance calculations': calcs, 'best so far': `${show(best.p)} at ${T.r(best.d)}` }
      });
    }));

    let truth = null;
    clusters.forEach((pts, c) => pts.forEach((p, j) => { const d = sq(q, p); if (!truth || d < truth.d) truth = { c, j, d, p }; }));
    const hit = truth.d === best.d;
    const cls = { [`${best.c},${best.j}`]: hit ? 'ans' : 'bad' };
    if (!hit) cls[`${truth.c},${truth.j}`] = 'ok';
    frames.push({
      note: hit
        ? `IVF answers ${show(best.p)}. Brute force over all ${total} points gives the same distance, ${T.r(truth.d)}: <b>correct</b>, with ${calcs} distance calculations against ${total}.` +
          (calcs >= total ? ' With so few points there is no saving; it appears when there are millions of points.' : '')
        : `IVF answers ${show(best.p)} at ${T.r(best.d)} after ${calcs} calculations, but brute force (${total} calculations) finds ${show(truth.p)} at only <b>${T.r(truth.d)}</b>, in cluster ${names[truth.c]}, which we skipped. That is the price of approximate search. Try nprobe = ${Math.min(nprobe + 1, clusters.length)}.`,
      table: table(cls),
      vars: { 'IVF calculations': calcs, 'brute force calculations': total, 'true nearest': `${show(truth.p)} at ${T.r(truth.d)}` },
      done: true,
      result: hit ? `${show(best.p)}, correct` : `${show(best.p)}, missed ${show(truth.p)}`,
      resultLabel: 'IVF found'
    });
    return frames;
  }
});
