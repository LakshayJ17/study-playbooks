TRACE.register('observability', {
  inputs: [
    { id: 'times', label: 'Response times in ms (spaces or commas)', value: '42 38 45 40 51 39 44 47 41 43 46 40 48 950 42 39 44 41 380 45' },
    { id: 'ps', label: 'Percentiles to compute', value: '50 95 99' }
  ],
  run(inp, T) {
    const xs = T.nums(inp.times, 'Response times');
    T.check(xs.length >= 2, 'Give at least 2 response times.');
    T.check(xs.length <= 40, 'Use 40 response times or fewer so every step stays readable.');
    T.check(xs.every(x => x >= 0), 'Response times cannot be negative.');
    const ps = T.nums(inp.ps, 'Percentiles');
    T.check(ps.length <= 6, 'Ask for 6 percentiles or fewer.');
    T.check(ps.every(p => p > 0 && p <= 100), 'Each percentile must be above 0 and at most 100, like 50, 95 or 99.');

    const n = xs.length;
    const frames = [];
    frames.push({
      note: `${n} requests, in the order they finished. Most are small; look for the few big ones. The question is: what single number describes "how fast is this service"?`,
      arrays: [{ label: 'response times (ms), as they arrived', values: xs }]
    });

    const s = xs.slice().sort((a, b) => a - b);
    frames.push({
      note: 'Percentiles need the values <b>sorted</b>, smallest first. Position k (counting from 1) holds the k-th fastest request.',
      arrays: [{ label: 'sorted (ms)', values: s }]
    });

    const sum = s.reduce((a, b) => a + b, 0);
    const mean = sum / n;
    const above = s.filter(x => x > mean).length;
    const clsMean = {};
    s.forEach((x, i) => { clsMean[i] = x > mean ? 'bad' : 'dim'; });
    frames.push({
      note: `Mean = sum ÷ count = ${T.r(sum)} ÷ ${n} = <b>${T.r(mean)} ms</b>. Only ${above} of ${n} requests are slower than the mean; ${n - above} are faster. The mean is pulled up by the outliers and describes almost no real request.`,
      arrays: [{ label: 'red = slower than the mean', values: s, cls: clsMean }],
      vars: { sum: T.r(sum), count: n, mean: T.r(mean) }
    });

    const results = [];
    for (const p of ps) {
      const rank = Math.max(1, Math.ceil(p * n / 100 - 1e-9));
      const v = s[rank - 1];
      results.push({ p, v });
      const cls = {};
      s.forEach((x, i) => { cls[i] = i < rank - 1 ? 'ok' : (i === rank - 1 ? 'ans' : ''); });
      frames.push({
        note: `<b>p${p}</b>: rank = ceil(${p}/100 × ${n}) = ceil(${T.r(p * n / 100)}) = ${rank}. The ${rank}-th value is <b>${T.r(v)} ms</b>, so ${p}% of requests took ${T.r(v)} ms or less.`,
        arrays: [{ label: `p${p}: green = at or below it`, values: s, cls }],
        vars: { p, rank, ['p' + p]: T.r(v) }
      });
    }

    const max = s[n - 1];
    const items = [{ k: 'mean', v: T.r(mean), show: T.r(mean) + ' ms', cls: 'cur' }]
      .concat(results.map(r => ({ k: 'p' + r.p, v: T.r(r.v), show: T.r(r.v) + ' ms', cls: r.p >= 90 ? 'bad' : 'ok' })))
      .concat([{ k: 'max', v: T.r(max), show: T.r(max) + ' ms' }]);
    const median = results.find(r => r.p === 50);
    frames.push({
      note: `Side by side. ${median ? `The median (p50, ${T.r(median.v)} ms) is the typical request; ` : ''}the high percentiles show the tail that unlucky users feel. Dashboards show p50, p95 and p99 together, and alerts use the tail, never the mean alone.`,
      bars: { label: 'summary (ms)', max: max || 1, items },
      vars: { mean: T.r(mean), max: T.r(max) },
      done: true,
      result: results.map(r => `p${r.p} ${T.r(r.v)} ms`).join(' · ') + ` · mean ${T.r(mean)} ms`,
      resultLabel: 'Summary'
    });
    return frames;
  }
});
