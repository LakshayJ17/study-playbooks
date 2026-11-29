TRACE.register('count-inversions', {
  inputs: [
    { id: 'a', label: 'a (the numbers)', value: '5 3 2 4 1' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'a');
    T.check(a.length <= 8, 'Use 8 numbers or fewer so the steps stay readable.');
    const n = a.length;
    const temp = Array(n).fill('');
    const frames = [];
    let total = 0;                                    // inversions counted so far, over all merges

    function view(lo, mid, hi, i, j, extra) {
      const cls = {};
      for (let t = 0; t < n; t++) cls[t] = 'dim';
      for (let t = lo; t < mid; t++) cls[t] = 'win';  // left half: teal
      for (let t = mid; t < hi; t++) cls[t] = 'cmp';  // right half: outlined
      const ptrs = {};
      if (i != null && i < mid) { cls[i] = 'cur'; ptrs[i] = 'i'; }
      if (j != null && j < hi) { cls[j] = 'cur'; ptrs[j] = 'j'; }
      const tcls = {};
      for (let t = lo; t < hi; t++) if (temp[t] !== '') tcls[t] = 'ok';
      return [
        { label: 'a', values: [...a], cls, ptrs },
        { label: 'temp (merged part)', values: temp.map((v, t) => (t >= lo && t < hi ? v : '')), cls: Object.assign(tcls, extra || {}) }
      ];
    }

    frames.push({
      note: `An inversion is a pair i &lt; j with a[i] &gt; a[j]: a bigger number standing before a smaller one. Merge sort splits a into halves, sorts each half, and counts while it merges.`,
      arrays: [{ label: 'a', values: [...a] }],
      vars: { n, inv: 0 }
    });

    function sortCount(lo, hi) {
      if (hi - lo <= 1) return 0;
      const mid = Math.floor((lo + hi) / 2);
      let inv = sortCount(lo, mid) + sortCount(mid, hi);
      for (let t = lo; t < hi; t++) temp[t] = '';
      const leftTxt = a.slice(lo, mid).join(', ');
      const rightTxt = a.slice(mid, hi).join(', ');
      frames.push({
        note: `Merge a[${lo}..${mid - 1}] = [${leftTxt}] (teal) with a[${mid}..${hi - 1}] = [${rightTxt}] (outlined). Both halves are already sorted. inv starts at ${inv}, the inversions found inside the two halves.`,
        arrays: view(lo, mid, hi, lo, mid),
        vars: { lo, mid, hi, inv, 'total so far': total }
      });
      let i = lo, j = mid, k = lo;
      while (i < mid && j < hi) {
        let note;
        const i0 = i, j0 = j, k0 = k;                 // the places compared in this step
        if (a[i] <= a[j]) {
          temp[k] = a[i];
          note = `a[i] = ${a[i]} &le; a[j] = ${a[j]}, so ${a[i]} goes next into temp. It is not bigger than anything on the right that is still waiting: no inversion.`;
          i++;
        } else {
          temp[k] = a[j];
          const add = mid - i;
          const bigger = a.slice(i, mid).join(', ');
          note = `a[i] = ${a[i]} &gt; a[j] = ${a[j]}, so ${a[j]} goes next into temp. ${a[j]} is smaller than every left number still waiting (${bigger}): inv += mid &minus; i = ${mid} &minus; ${i} = <b>${add}</b>.`;
          inv += add;
          total += add;
          j++;
        }
        k++;
        frames.push({ note, arrays: view(lo, mid, hi, i0, j0, { [k0]: 'cur' }), vars: { i: i0, j: j0, k: k0, inv, 'total so far': total } });
      }
      const rest = [];
      while (i < mid) { temp[k++] = a[i]; rest.push(a[i++]); }
      while (j < hi) { temp[k++] = a[j]; rest.push(a[j++]); }
      for (let t = lo; t < hi; t++) a[t] = temp[t];
      frames.push({
        note: (rest.length ? `One half is used up, so copy the rest (${rest.join(', ')}) as it is. ` : '') +
          `a[${lo}..${hi - 1}] is now sorted: [${a.slice(lo, hi).join(', ')}]. This merge found ${inv} inversion${inv === 1 ? '' : 's'} in total (inside the halves and across).`,
        arrays: [{ label: 'a', values: [...a], cls: Object.fromEntries(T.range(n).map(t => [t, t >= lo && t < hi ? 'ok' : 'dim'])) }],
        vars: { lo, hi, inv, 'total so far': total }
      });
      return inv;
    }

    const ans = sortCount(0, n);
    frames.push({
      note: n <= 1
        ? 'One number cannot be out of order with itself. The answer is 0.'
        : `The whole array is sorted, and every inversion was counted exactly once, at the merge where its two numbers met. Answer: ${ans}.`,
      arrays: [{ label: 'a (sorted)', values: [...a] }],
      vars: { inv: ans },
      done: true,
      result: String(ans)
    });
    return frames;
  }
});
