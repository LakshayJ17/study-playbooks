TRACE.register('sliding-window', {
  inputs: [
    { id: 'nums', label: 'a (positive numbers)', value: '2 1 5 1 3 2' },
    { id: 's', label: 'S (window_sum must be at most S)', value: '7' }
  ],
  run(inp, T) {
    const a = T.ints(inp.nums, 'Numbers');
    const S = T.int(inp.s, 'Limit S');
    T.check(a.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(a.every(x => x > 0), 'Use positive numbers only. Sliding window on sums breaks with zero or negative numbers.');

    const frames = [];
    let L = 0, sum = 0, best = 0, bestL = 0, bestR = -1;

    const cells = (Lx, Rx, extra) => {
      const c = {};
      for (let k = 0; k < Lx; k++) c[k] = 'dim';
      for (let k = Lx; k <= Rx; k++) c[k] = 'win';
      return Object.assign(c, extra || {});
    };
    const ptrs = (Lx, Rx) => {
      if (Lx > Rx) return { [Rx]: 'R' };
      if (Lx === Rx) return { [Lx]: 'L R' };
      return { [Lx]: 'L', [Rx]: 'R' };
    };

    frames.push({
      note: `The window starts empty (window_sum = 0). R will move right one step at a time and add a number. If window_sum goes above ${S}, L moves right to remove numbers.`,
      arrays: [{ label: 'a', values: [...a] }],
      vars: { L: 0, window_sum: 0, best: 0 }
    });

    for (let R = 0; R < a.length; R++) {
      sum += a[R];
      frames.push({
        note: `Expand: R moves to index ${R} and a[${R}] = ${a[R]} comes into the window. window_sum is now ${sum}.` +
          (sum > S ? ` That is more than ${S}, so the window is too big.` : ` That is at most ${S}, so the window is fine.`),
        arrays: [{ label: 'a', values: [...a], cls: cells(L, R, { [R]: sum > S ? 'bad' : 'cur' }), ptrs: ptrs(L, R) }],
        vars: { L, R, window_sum: sum, best }
      });
      while (sum > S) {
        const out = a[L];
        sum -= out;
        L++;
        frames.push({
          note: `Shrink: a[${L - 1}] = ${out} leaves from the left and L moves to index ${L}. window_sum is now ${sum}.` +
            (sum > S ? ' Still too big, so we shrink again.' : ' Now the window is valid again.'),
          arrays: [{ label: 'a', values: [...a], cls: cells(L, R, { [L - 1]: 'bad' }), ptrs: ptrs(L, R) }],
          vars: { L, R, window_sum: sum, best }
        });
      }
      const len = R - L + 1;
      if (len > best) {
        best = len; bestL = L; bestR = R;
        frames.push({
          note: `The window from index ${L} to ${R} has R - L + 1 = ${len} number${len === 1 ? '' : 's'} and window_sum ${sum}. That is the longest valid window so far, so best = ${best}.`,
          arrays: [{ label: 'a', values: [...a], cls: cells(L, R, Object.fromEntries(T.range(len).map(k => [L + k, 'ok']))), ptrs: ptrs(L, R) }],
          vars: { L, R, window_sum: sum, best }
        });
      }
    }

    const fin = {};
    for (let k = bestL; k <= bestR; k++) fin[k] = 'ans';
    frames.push({
      note: best
        ? `R reached the end. The longest window with sum at most ${S} has length ${best} (index ${bestL} to ${bestR}). L and R each moved at most ${a.length} times, so this took O(n) steps.`
        : `Every single number is bigger than ${S}, so no window is valid. The answer is 0.`,
      arrays: [{ label: 'a', values: [...a], cls: fin }],
      vars: { best },
      done: true,
      result: String(best)
    });
    return frames;
  }
});
