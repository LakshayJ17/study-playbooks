TRACE.register('gift-boxes', {
  inputs: [
    { id: 'k', label: 'k (boxes)', value: '3' },
    { id: 'g', label: 'gifts (type of each gift, in a row)', value: '1 1 2 2 3 3' }
  ],
  run(inp, T) {
    const k = T.int(inp.k, 'k (boxes)');
    const g = T.ints(inp.g, 'gifts');
    const n = g.length;
    T.check(n <= 8, 'Use 8 gifts or fewer so the steps stay readable.');
    T.check(k >= 1 && k <= n, 'k must be between 1 and n, the number of gifts.');
    T.check(k <= 4, 'Use at most 4 boxes so the table stays small.');

    const dp = Array.from({ length: k + 1 }, () => Array(n + 1).fill(-1));
    dp[0][0] = 0;
    const from = Array.from({ length: k + 1 }, () => Array(n + 1).fill(-1));
    const show = () => dp.map(r => r.map(v => (v < 0 ? '–' : v)));
    const rowLabels = T.range(k + 1).map(b => `b=${b}`);
    const colLabels = T.range(n + 1).map(i => `i=${i}`);
    const frames = [];

    frames.push({
      note: 'dp[b][i] = best total when the first i gifts go into b boxes (row b, column i). At the start only dp[0][0] = 0 is possible (no gifts, no boxes). A dash means -1, impossible.',
      arrays: [{ label: 'gifts', values: [...g] }],
      table: { title: 'dp', rowLabels, colLabels, cells: show(), cls: { '0,0': 'ok' } },
      vars: { n, k }
    });

    for (let b = 1; b <= k; b++) {
      for (let i = b; i <= n; i++) {
        const seen = new Set();
        let best = -1, bestJ = -1, bestD = 0;
        const tried = [];
        for (let j = i - 1; j >= b - 1; j--) {
          seen.add(g[j]);
          if (dp[b - 1][j] >= 0) {
            const v = dp[b - 1][j] + seen.size;
            tried.push(`j=${j}: ${dp[b - 1][j]} + ${seen.size} = ${v}`);
            if (v > best) { best = v; bestJ = j; bestD = seen.size; }
          }
        }
        dp[b][i] = best;
        from[b][i] = bestJ;
        const gcls = {};
        for (let x = 0; x < n; x++) gcls[x] = x >= bestJ && x < i ? 'win' : (x < bestJ ? 'dim' : '');
        Object.keys(gcls).forEach(x => { if (!gcls[x]) delete gcls[x]; });
        const tcls = { [`${b},${i}`]: 'cur' };
        if (bestJ >= 0) tcls[`${b - 1},${bestJ}`] = 'cmp';
        frames.push({
          note: best < 0
            ? `dp[${b}][${i}]: no way to fill ${b} boxes with ${i} gifts.`
            : `dp[${b}][${i}]: the best last box is gifts ${bestJ}..${i - 1} (j = ${bestJ}, teal), with distinct = ${bestD}. Before it, dp[${b - 1}][${bestJ}] = ${dp[b - 1][bestJ]}. Total ${best}. Tried dp[${b - 1}][j] + distinct for each j: ${tried.join('; ')}.`,
          arrays: [{ label: 'gifts', values: [...g], cls: gcls, ptrs: bestJ >= 0 ? (bestJ === i - 1 ? { [bestJ]: 'j' } : { [bestJ]: 'j', [i - 1]: 'i-1' }) : {} }],
          table: { title: 'dp', rowLabels, colLabels, cells: show(), cls: tcls },
          vars: best < 0 ? { b, i, 'dp[b][i]': -1 } : { b, i, j: bestJ, distinct: bestD, 'dp[b][i]': best }
        });
      }
    }

    // rebuild the best split for the final message
    const boxes = [];
    let i = n;
    for (let b = k; b >= 1; b--) { const j = from[b][i]; boxes.unshift(`[${g.slice(j, i).join(' ')}]`); i = j; }
    frames.push({
      note: `The answer is dp[${k}][${n}] = ${dp[k][n]}. One best split is ${boxes.join(' ')}.`,
      done: true,
      result: String(dp[k][n]),
      table: { title: 'dp', rowLabels, colLabels, cells: show(), cls: { [`${k},${n}`]: 'ans' } },
      vars: { 'dp[k][n]': dp[k][n] }
    });
    return frames;
  }
});
