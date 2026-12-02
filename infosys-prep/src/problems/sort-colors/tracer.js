TRACE.register('sort-colors', {
  inputs: [
    { id: 'numbers', label: 'numbers (only 0, 1 and 2)', value: '1 2 0 2 1 0 1' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.every(v => v === 0 || v === 1 || v === 2), 'Use only the numbers 0, 1 and 2.');
    T.check(numbers.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');

    const n = numbers.length;
    const frames = [];
    let low = 0, mid = 0, high = n - 1;

    function view(extra) {
      const cls = {};
      for (let j = 0; j < low; j++) cls[j] = 'ok';          // 0 zone
      for (let j = low; j < mid; j++) cls[j] = 'win';       // 1 zone
      for (let j = high + 1; j < n; j++) cls[j] = 'dim';     // 2 zone
      Object.assign(cls, extra || {});
      const names = {};
      const add = (j, s) => { if (j >= 0 && j < n) names[j] = names[j] ? names[j] + ' ' + s : s; };
      add(low, 'low'); add(mid, 'mid'); add(high, 'high');
      return [{ label: 'numbers', values: [...numbers], cls, ptrs: names }];
    }

    frames.push({
      note: `The list holds only 0s, 1s and 2s, and we must sort it in one walk using swaps. Three markers split it into zones: green will be the 0s (before low), teal the 1s (low to mid &minus; 1), grey the 2s (after high). Everything from mid to high is not looked at yet. We start with low = 0, mid = 0, high = ${n - 1}: nothing looked at so far.`,
      arrays: view({ [mid]: 'cur' }),
      vars: { low, mid, high }
    });

    while (mid <= high) {
      const value = numbers[mid];
      let note;
      if (value === 0) {
        const was = numbers[low];
        [numbers[low], numbers[mid]] = [numbers[mid], numbers[low]];
        note = low === mid
          ? `The number at mid (position ${mid}) is a 0. low and mid are the same position, so the swap changes nothing. The 0 joins the 0 zone: low and mid both move right.`
          : `The number at mid (position ${mid}) is a 0. Swap it with the ${was} at low (position ${low}), the first number of the teal 1 zone: the 0 joins the 0 zone and the 1 moves to the end of the 1 zone. That 1 was already looked at, so low and mid both move right.`;
        low++; mid++;
      } else if (value === 1) {
        note = `The number at mid (position ${mid}) is a 1. The 1 zone ends right here, so it is already in place: just move mid right.`;
        mid++;
      } else {
        const was = numbers[high];
        [numbers[mid], numbers[high]] = [numbers[high], numbers[mid]];
        note = mid === high
          ? `The number at mid (position ${mid}) is a 2, and high is the same position. The 2 joins the 2 zone: high moves left.`
          : `The number at mid (position ${mid}) is a 2. Swap it with the ${was} at high (position ${high}): the 2 joins the 2 zone, so high moves left. mid stays, because the ${was} that came from high has not been looked at yet.`;
        high--;
      }
      frames.push({ note, arrays: view(mid <= high ? { [mid]: 'cur' } : {}), vars: { low, mid, high } });
    }

    const result = numbers.join(' ');
    frames.push({
      note: `mid (${mid}) has passed high (${high}): nothing is left unchecked. The list is sorted in one pass: <b>${result}</b>.`,
      arrays: view(),
      vars: { low, mid, high },
      done: true,
      result
    });
    return frames;
  }
});
