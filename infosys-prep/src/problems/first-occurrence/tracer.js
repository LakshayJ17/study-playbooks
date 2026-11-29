TRACE.register('first-occurrence', {
  inputs: [
    { id: 'a', label: 'a (sorted numbers)', value: '1 2 2 2 3 4 5' },
    { id: 't', label: 'target', value: '2' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'Sorted numbers');
    const target = T.int(inp.t, 'Target');
    T.check(a.length <= 16, 'Use 16 numbers or fewer so the steps stay readable.');
    for (let i = 1; i < a.length; i++) {
      T.check(a[i - 1] <= a[i], 'The numbers must be sorted from small to big. Binary search only works on sorted data.');
    }

    const frames = [];
    let lo = 0, hi = a.length - 1, ans = -1;

    function cls(mid, kind) {
      const c = {};
      for (let k = 0; k < a.length; k++) c[k] = (k >= lo && k <= hi) ? 'win' : 'dim';
      if (ans >= 0) c[ans] = 'ok';
      if (mid != null) c[mid] = kind || 'cur';
      return c;
    }
    function ptrs(mid) {
      const p = {};
      if (lo <= hi) { p[lo] = 'lo'; p[hi] = lo === hi ? 'lo' : 'hi'; }
      if (mid != null) p[mid] = 'mid';
      return p;
    }

    frames.push({
      note: `We search for ${target}. The teal area (lo..hi) is where the first ${target} could still be. Right now that is the whole list.`,
      arrays: [{ label: 'a', values: [...a], cls: cls(null), ptrs: ptrs(null) }],
      vars: { n: a.length, target, lo, hi, ans }
    });

    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      let note = `mid = (${lo} + ${hi}) / 2 = ${mid}. a[${mid}] = ${a[mid]}. `;
      const beforeCls = cls(mid, 'cur');
      const beforePtrs = ptrs(mid);
      if (a[mid] === target) {
        ans = mid;
        note += `It equals ${target}. Save ans = ${mid}, but an earlier ${target} might exist, so search the left half: hi = ${mid - 1}.`;
        hi = mid - 1;
      } else if (a[mid] < target) {
        note += `${a[mid]} is smaller than ${target}, so everything at or left of mid is too small. Move right: lo = ${mid + 1}.`;
        lo = mid + 1;
      } else {
        note += `${a[mid]} is bigger than ${target}, so everything at or right of mid is too big. Move left: hi = ${mid - 1}.`;
        hi = mid - 1;
      }
      frames.push({
        note,
        arrays: [{ label: 'a', values: [...a], cls: beforeCls, ptrs: beforePtrs }],
        vars: { lo, hi, mid, ans }
      });
    }

    const c = {};
    for (let k = 0; k < a.length; k++) c[k] = 'dim';
    if (ans >= 0) c[ans] = 'ans';
    frames.push({
      note: ans >= 0
        ? `lo (${lo}) has passed hi (${hi}), so the search area is empty. The first ${target} is at index ${ans}.`
        : `lo (${lo}) has passed hi (${hi}), so the search area is empty. We never saw ${target}, so the answer is -1.`,
      arrays: [{ label: 'a', values: [...a], cls: c }],
      vars: { ans },
      done: true,
      result: String(ans)
    });
    return frames;
  }
});
