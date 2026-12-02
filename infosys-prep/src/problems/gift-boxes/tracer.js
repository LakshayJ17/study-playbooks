TRACE.register('gift-boxes', {
  inputs: [
    { id: 'k', label: 'k (how many boxes)', value: '3' },
    { id: 'gifts', label: 'gifts (the type of each gift, in row order)', value: '1 1 2 2 3 3' }
  ],
  run(inp, T) {
    const k = T.int(inp.k, 'k (boxes)');
    const gifts = T.ints(inp.gifts, 'gifts');
    const n = gifts.length;
    T.check(n <= 8, 'Use 8 gifts or fewer so the steps stay readable.');
    T.check(k >= 1 && k <= n, 'k must be between 1 and n, the number of gifts.');
    T.check(k <= 4, 'Use at most 4 boxes so the table stays small.');

    const most = Array.from({ length: k + 1 }, () => Array(n + 1).fill(-1));
    most[0][0] = 0;
    const from = Array.from({ length: k + 1 }, () => Array(n + 1).fill(-1));
    const show = () => most.map(row => row.map(total => (total < 0 ? '–' : total)));
    const rowLabels = T.range(k + 1).map(used => `${used} box${used === 1 ? '' : 'es'}`);
    const colLabels = T.range(n + 1).map(i => `i=${i}`);
    const frames = [];

    frames.push({
      note: `${n} gifts stand in a row with types ${gifts.join(', ')}. We cut the row into exactly ${k} box${k === 1 ? '' : 'es'} of neighbours; a box is worth its number of different types. most[used][i] = the best total worth when the first i gifts go into <i>used</i> boxes (row = boxes used, column = i). At the start only most[0][0] = 0 is possible: no gifts in no boxes. A dash means -1, impossible.`,
      arrays: [{ label: 'gifts', values: [...gifts] }],
      table: { title: 'most[used][i]', rowLabels, colLabels, cells: show(), cls: { '0,0': 'ok' } },
      vars: { n, k }
    });

    for (let used = 1; used <= k; used++) {
      for (let i = used; i <= n; i++) {
        const seen = new Set();
        let best = -1, bestJ = -1, bestDistinct = 0;
        const tried = [];
        for (let j = i - 1; j >= used - 1; j--) {
          seen.add(gifts[j]);
          if (most[used - 1][j] >= 0) {
            const total = most[used - 1][j] + seen.size;
            tried.push(`start ${j} gives ${most[used - 1][j]} + ${seen.size} = ${total}`);
            if (total > best) { best = total; bestJ = j; bestDistinct = seen.size; }
          }
        }
        most[used][i] = best;
        from[used][i] = bestJ;
        const gcls = {};
        for (let spot = 0; spot < n; spot++) gcls[spot] = spot >= bestJ && spot < i ? 'win' : (spot < bestJ ? 'dim' : '');
        Object.keys(gcls).forEach(spot => { if (!gcls[spot]) delete gcls[spot]; });
        const tcls = { [`${used},${i}`]: 'cur' };
        if (bestJ >= 0) tcls[`${used - 1},${bestJ}`] = 'cmp';
        frames.push({
          note: best < 0
            ? `most[${used}][${i}]: there is no way to fill ${used} boxes with ${i} gifts.`
            : `most[${used}][${i}]: the first ${i} gift${i === 1 ? '' : 's'} in ${used} box${used === 1 ? '' : 'es'}. The last box ends at position ${i - 1}; we try every start j and add the best for the gifts in front (most[${used - 1}][j]) to the last box's different types: ${tried.join('; ')}. ` +
              `The best last box is ${bestJ === i - 1 ? 'the gift at position ' + bestJ : 'the gifts at positions ' + bestJ + ' to ' + (i - 1)} (teal), with ${bestDistinct} different type${bestDistinct === 1 ? '' : 's'}, so most[${used}][${i}] = ${most[used - 1][bestJ]} + ${bestDistinct} = <b>${best}</b>.`,
          arrays: [{ label: 'gifts', values: [...gifts], cls: gcls, ptrs: bestJ >= 0 ? (bestJ === i - 1 ? { [bestJ]: 'j' } : { [bestJ]: 'j', [i - 1]: 'i-1' }) : {} }],
          table: { title: 'most[used][i]', rowLabels, colLabels, cells: show(), cls: tcls },
          vars: best < 0 ? { used, i, 'most[used][i]': -1 } : { used, i, j: bestJ, distinct: bestDistinct, 'most[used][i]': best }
        });
      }
    }

    // rebuild the best split for the final message
    const boxes = [];
    let i = n;
    for (let used = k; used >= 1; used--) { const j = from[used][i]; boxes.unshift(`[${gifts.slice(j, i).join(' ')}]`); i = j; }
    frames.push({
      note: `The answer is most[${k}][${n}] = ${most[k][n]}: all ${n} gifts in ${k} box${k === 1 ? '' : 'es'}. Following the best starts back gives one best cut: ${boxes.join(' ')}.`,
      done: true,
      result: String(most[k][n]),
      table: { title: 'most[used][i]', rowLabels, colLabels, cells: show(), cls: { [`${k},${n}`]: 'ans' } },
      vars: { 'most[k][n]': most[k][n] }
    });
    return frames;
  }
});
