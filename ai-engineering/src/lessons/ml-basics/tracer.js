TRACE.register('ml-basics', {
  inputs: [
    { id: 'pts', label: 'Training fruits: size sweetness label (one per line)', type: 'textarea',
      value: '4 1 lemon\n5 2 lemon\n5 3 lemon\n6 3 lemon\n7 5 orange\n7 6 orange\n8 7 orange\n9 7 orange' },
    { id: 'q', label: 'New fruit: size sweetness', value: '6 5' },
    { id: 'k', label: 'k (how many neighbours vote)', value: '3' }
  ],
  run(inp, T) {
    const lines = T.lines(inp.pts);
    T.check(lines.length >= 2, 'Give at least 2 training fruits, one per line, like: 4 1 lemon');
    T.check(lines.length <= 12, 'Use 12 training fruits or fewer so the steps stay readable.');
    const pts = lines.map((l, i) => {
      const parts = l.split(/\s+/);
      T.check(parts.length === 3, `Line ${i + 1} ("${l}") should be two numbers and a label, like: 4 1 lemon`);
      const [a, b] = T.nums(parts.slice(0, 2).join(' '), `Line ${i + 1}`);
      return { x: a, y: b, label: parts[2] };
    });
    const q = T.nums(inp.q, 'New fruit');
    T.check(q.length === 2, 'The new fruit needs exactly two numbers: size and sweetness, like 6 5.');
    const k = T.int(inp.k, 'k');
    T.check(k >= 1 && k <= pts.length, `k must be between 1 and ${pts.length} (the number of training fruits).`);
    const frames = [];
    const cols = ['size', 'sweetness', 'label', 'distance'];
    const dist = pts.map(() => '?');

    frames.push({
      note: `We have ${pts.length} fruits whose labels we know, and a new fruit at size ${q[0]}, sweetness ${q[1]}. k-nearest neighbours: find the ${k} closest known fruits and let them vote.`,
      table: { title: 'training data', colLabels: cols, cells: pts.map((p, i) => [p.x, p.y, p.label, dist[i]]) },
      vars: { 'new fruit': `(${q[0]}, ${q[1]})`, k }
    });

    const d = pts.map(p => Math.sqrt((q[0] - p.x) ** 2 + (q[1] - p.y) ** 2));
    pts.forEach((p, i) => {
      const a = T.r((q[0] - p.x) ** 2), b = T.r((q[1] - p.y) ** 2);
      dist[i] = T.r(d[i]);
      frames.push({
        note: `Fruit ${i + 1} (${p.label}): (${q[0]} − ${p.x})² + (${q[1]} − ${p.y})² = ${a} + ${b} = ${T.r(a + b)}, and √${T.r(a + b)} = <b>${T.r(d[i])}</b>.` +
          (i === 0 ? ' This is the straight-line distance: square the differences, add, take the square root.' : ''),
        table: { title: 'distance to the new fruit', colLabels: cols, cells: pts.map((r, j) => [r.x, r.y, r.label, dist[j]]), cls: { [i + ',3']: 'cur', [i + ',2']: 'cur' } }
      });
    });

    const order = T.range(pts.length).sort((a, b) => d[a] - d[b]);
    const winCls = {};
    order.forEach((j, r) => { [0, 1, 2, 3].forEach(c => { winCls[r + ',' + c] = r < k ? 'win' : 'dim'; }); });
    frames.push({
      note: `Sort by distance, smallest first. The top ${k} (highlighted) are the nearest neighbours; the rest do not get a vote.`,
      table: { title: 'sorted by distance', colLabels: cols, cells: order.map(j => [pts[j].x, pts[j].y, pts[j].label, T.r(d[j])]), cls: winCls }
    });

    const votes = {};
    const firstSeen = {};
    order.slice(0, k).forEach((j, r) => {
      votes[pts[j].label] = (votes[pts[j].label] || 0) + 1;
      if (!(pts[j].label in firstSeen)) firstSeen[pts[j].label] = r;
    });
    const labels = Object.keys(votes);
    const most = Math.max(...Object.values(votes));
    const tied = labels.filter(l => votes[l] === most);
    const winner = tied.sort((a, b) => firstSeen[a] - firstSeen[b])[0];
    const tieNote = tied.length > 1 ? ` It is a tie, so we break it by the single nearest fruit. An odd k avoids ties when there are two labels.` : '';
    frames.push({
      note: `Count the votes: ${labels.map(l => `${l} ${votes[l]}`).join(', ')}. The new fruit is labelled <b>${winner}</b>.${tieNote}`,
      bars: { label: `votes from the ${k} nearest`, max: k, items: labels.map(l => ({ k: l, v: votes[l], show: String(votes[l]), cls: l === winner ? 'ans' : '' })) },
      done: true, result: winner, resultLabel: 'Prediction'
    });
    return frames;
  }
});
