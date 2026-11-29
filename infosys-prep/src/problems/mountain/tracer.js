TRACE.register('mountain', {
  inputs: [
    { id: 'a', label: 'a (the array)', value: '1 2 3 4 5' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'Array');
    const n = a.length;
    T.check(n <= 12, 'Use 12 numbers or fewer so the steps stay readable.');

    const dist = T.range(n).map(i => Math.min(i, n - 1 - i));
    const vote = [];
    const count = {};
    const frames = [];

    frames.push({
      note: 'A mountain is c, c+1, c+2, ... and back down. The second row is dist = min(i, n - 1 - i): how far each position is from the nearer end. That is how much higher than c it must be.',
      arrays: [
        { label: 'a', values: [...a] },
        { label: 'dist', values: [...dist] }
      ],
      vars: {}
    });

    for (let i = 0; i < n; i++) {
      const c = a[i] - dist[i];
      vote.push(c);
      count[c] = (count[c] || 0) + 1;
      frames.push({
        note: `i = ${i}: a[i] = ${a[i]} and dist = ${dist[i]} (${dist[i]} step${dist[i] === 1 ? '' : 's'} from the nearer end). It can stay only if c = a[i] - dist = ${a[i]} - ${dist[i]} = <b>${c}</b>. That is its vote, so count[${c}] becomes ${count[c]}.`,
        arrays: [
          { label: 'a', values: [...a], cls: { [i]: 'cur' }, ptrs: { [i]: 'i' } },
          { label: 'dist', values: [...dist], cls: { [i]: 'cur' } },
          { label: 'c (the vote)', values: [...vote], cls: { [i]: 'cur' } }
        ],
        vars: Object.fromEntries(Object.entries(count).map(([k, v]) => ['count[' + k + ']', v]))
      });
    }

    let bestC = null, best = 0;
    for (const [k, v] of Object.entries(count)) if (v > best) { best = v; bestC = Number(k); }
    const cls = {};
    vote.forEach((c, i) => { cls[i] = c === bestC ? 'ok' : 'bad'; });
    const target = dist.map(d => bestC + d);

    frames.push({
      note: `c = ${bestC} has the most votes: best = max(count.values()) = ${best}. Green elements already fit the mountain that starts at ${bestC}. Red ones must change.`,
      arrays: [
        { label: 'a', values: [...a], cls },
        { label: 'c (the vote)', values: [...vote], cls },
        { label: 'mountain', values: target, cls }
      ],
      vars: { c: bestC, best, 'n - best': n - best }
    });

    frames.push({
      note: `We keep ${best} element${best === 1 ? '' : 's'} and change the other ${n - best}. Answer: n - best = ${n} - ${best} = <b>${n - best}</b>.`,
      arrays: [{ label: 'mountain', values: target, cls: Object.fromEntries(T.range(n).map(i => [i, 'ans'])) }],
      done: true,
      result: String(n - best),
      vars: { 'n - best': n - best }
    });
    return frames;
  }
});
