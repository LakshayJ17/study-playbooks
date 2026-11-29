TRACE.register('rotated-search', {
  inputs: [
    { id: 'a', label: 'a (rotated sorted numbers, all different)', value: '15 18 22 29 3 7 9 12' },
    { id: 't', label: 'target', value: '9' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'Rotated sorted numbers');
    const target = T.int(inp.t, 'Target');
    T.check(a.length <= 16, 'Use 16 numbers or fewer so the steps stay readable.');
    T.check(new Set(a).size === a.length, 'All numbers must be different in this problem.');
    let drops = 0;
    for (let i = 0; i + 1 < a.length; i++) if (a[i] > a[i + 1]) drops++;
    T.check(drops === 0 || (drops === 1 && a[a.length - 1] < a[0]),
      'This is not a rotated sorted list. It should be one sorted run, or two sorted runs where every number in the second run is smaller than the first number, like 15 18 22 29 3 7 9 12.');

    const n = a.length;
    const frames = [];
    let lo = 0, hi = n - 1, ans = -1;

    function cls(mid, sortedFrom, sortedTo) {
      const c = {};
      for (let k = 0; k < n; k++) c[k] = (k >= lo && k <= hi) ? 'win' : 'dim';
      if (sortedFrom != null) for (let k = sortedFrom; k <= sortedTo; k++) c[k] = 'cmp';
      if (mid != null) c[mid] = 'cur';
      return c;
    }
    function ptrs(mid) {
      const p = {};
      p[lo] = 'lo';
      p[hi] = lo === hi ? 'lo' : 'hi';
      if (mid != null) p[mid] = 'mid';
      return p;
    }

    let dropNote = 'This list was never turned, so it is one sorted run.';
    for (let i = 0; i + 1 < n; i++) {
      if (a[i] > a[i + 1]) dropNote = `The drop is between ${a[i]} and ${a[i + 1]}. On each side of it the numbers are sorted.`;
    }
    frames.push({
      note: `We look for target = ${target}. ${dropNote} The teal area (lo..hi) is where ${target} could still be: right now, the whole list.`,
      arrays: [{ label: 'a', values: [...a], cls: cls(null), ptrs: ptrs(null) }],
      vars: { target, lo, hi, ans }
    });

    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      let note = `mid = (${lo} + ${hi}) // 2 = ${mid}, and a[${mid}] = ${a[mid]}. `;
      if (a[mid] === target) {
        ans = mid;
        const c = cls(null);
        c[mid] = 'ans';
        frames.push({
          note: note + `That is our target. ans = ${mid}, and we stop.`,
          arrays: [{ label: 'a', values: [...a], cls: c, ptrs: ptrs(mid) }],
          vars: { lo, hi, mid, ans }
        });
        break;
      }
      let c, p = ptrs(mid);
      if (a[lo] <= a[mid]) {
        c = cls(mid, lo, mid);
        note += `It is not ${target}. a[lo] = ${a[lo]} is at most a[mid] = ${a[mid]}, so the left half ${a[lo]} .. ${a[mid]} has no drop. It is sorted (dashed outline). `;
        if (a[lo] <= target && target < a[mid]) {
          note += `${target} lies between ${a[lo]} and ${a[mid]}, so it can only be in this left half. Keep it: hi = ${mid - 1}.`;
          hi = mid - 1;
        } else {
          note += `${target} is not between ${a[lo]} and ${a[mid]}, so it cannot be in the left half. Throw it away: lo = ${mid + 1}.`;
          lo = mid + 1;
        }
      } else {
        c = cls(mid, mid, hi);
        note += `It is not ${target}. a[lo] = ${a[lo]} is bigger than a[mid] = ${a[mid]}, so the drop is in the left half. That means the right half ${a[mid]} .. ${a[hi]} is sorted (dashed outline). `;
        if (a[mid] < target && target <= a[hi]) {
          note += `${target} lies between ${a[mid]} and ${a[hi]}, so it can only be in this right half. Keep it: lo = ${mid + 1}.`;
          lo = mid + 1;
        } else {
          note += `${target} is not between ${a[mid]} and ${a[hi]}, so it cannot be in the right half. Throw it away: hi = ${mid - 1}.`;
          hi = mid - 1;
        }
      }
      frames.push({ note, arrays: [{ label: 'a', values: [...a], cls: c, ptrs: p }], vars: { lo, hi, mid, ans } });
    }

    const c = {};
    for (let k = 0; k < n; k++) c[k] = 'dim';
    if (ans >= 0) c[ans] = 'ans';
    frames.push({
      note: ans >= 0
        ? `${target} is at index ${ans}. We needed only ${frames.length - 1} look${frames.length - 1 === 1 ? '' : 's'} at the middle.`
        : `lo (${lo}) has passed hi (${hi}), so the search area is empty. ${target} is not in the list, so the answer is -1.`,
      arrays: [{ label: 'a', values: [...a], cls: c }],
      vars: { ans },
      done: true,
      result: String(ans)
    });
    return frames;
  }
});
