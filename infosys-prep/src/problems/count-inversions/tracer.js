TRACE.register('count-inversions', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '5 3 2 4 1' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.length <= 8, 'Use 8 numbers or fewer so the steps stay readable.');
    const n = numbers.length;
    const merged = Array(n).fill('');
    const frames = [];
    let total = 0;                                    // inversions counted so far, over all merges

    function view(low, mid, high, i, j, extra) {
      const cls = {};
      for (let t = 0; t < n; t++) cls[t] = 'dim';
      for (let t = low; t < mid; t++) cls[t] = 'win';  // left half: teal
      for (let t = mid; t < high; t++) cls[t] = 'cmp';  // right half: outlined
      const ptrs = {};
      if (i != null && i < mid) { cls[i] = 'cur'; ptrs[i] = 'i'; }
      if (j != null && j < high) { cls[j] = 'cur'; ptrs[j] = 'j'; }
      const tcls = {};
      for (let t = low; t < high; t++) if (merged[t] !== '') tcls[t] = 'ok';
      return [
        { label: 'numbers', values: [...numbers], cls, ptrs },
        { label: 'merged (filled so far)', values: merged.map((v, t) => (t >= low && t < high ? v : '')), cls: Object.assign(tcls, extra || {}) }
      ];
    }

    frames.push({
      note: `An inversion is a pair of positions i &lt; j with numbers[i] &gt; numbers[j]: a bigger number standing before a smaller one. Merge sort splits the list into halves, sorts each half, and counts while it merges.`,
      arrays: [{ label: 'numbers', values: [...numbers] }],
      vars: { n, inversions: 0 }
    });

    function sortCount(low, high) {
      if (high - low <= 1) return 0;
      const mid = Math.floor((low + high) / 2);
      let inversions = sortCount(low, mid) + sortCount(mid, high);
      for (let t = low; t < high; t++) merged[t] = '';
      const leftTxt = numbers.slice(low, mid).join(', ');
      const rightTxt = numbers.slice(mid, high).join(', ');
      frames.push({
        note: `Merge positions ${low} to ${mid - 1}, [${leftTxt}] (teal), with positions ${mid} to ${high - 1}, [${rightTxt}] (outlined). Both halves are already sorted. inversions starts at ${inversions}: the inversions found inside the two halves.`,
        arrays: view(low, mid, high, low, mid),
        vars: { low, mid, high, inversions, 'total so far': total }
      });
      let i = low, j = mid, slot = low;
      while (i < mid && j < high) {
        let note;
        const i0 = i, j0 = j, slot0 = slot;           // the positions compared in this step
        if (numbers[i] <= numbers[j]) {
          merged[slot] = numbers[i];
          note = `numbers[i] = ${numbers[i]} &le; numbers[j] = ${numbers[j]}, so ${numbers[i]} goes next into merged. It is not bigger than anything on the right that is still waiting: no inversion.`;
          i++;
        } else {
          merged[slot] = numbers[j];
          const added = mid - i;
          const bigger = numbers.slice(i, mid).join(', ');
          note = `numbers[i] = ${numbers[i]} &gt; numbers[j] = ${numbers[j]}, so ${numbers[j]} goes next into merged. ${numbers[j]} is smaller than every left number still waiting (${bigger}): inversions += mid &minus; i = ${mid} &minus; ${i} = <b>${added}</b>.`;
          inversions += added;
          total += added;
          j++;
        }
        slot++;
        frames.push({ note, arrays: view(low, mid, high, i0, j0, { [slot0]: 'cur' }), vars: { i: i0, j: j0, slot: slot0, inversions, 'total so far': total } });
      }
      const rest = [];
      while (i < mid) { merged[slot++] = numbers[i]; rest.push(numbers[i++]); }
      while (j < high) { merged[slot++] = numbers[j]; rest.push(numbers[j++]); }
      for (let t = low; t < high; t++) numbers[t] = merged[t];
      frames.push({
        note: (rest.length ? `One half is used up, so copy the rest (${rest.join(', ')}) as it is. ` : '') +
          `Positions ${low} to ${high - 1} are now sorted: [${numbers.slice(low, high).join(', ')}]. This merge found ${inversions} inversion${inversions === 1 ? '' : 's'} in total (inside the halves and across).`,
        arrays: [{ label: 'numbers', values: [...numbers], cls: Object.fromEntries(T.range(n).map(t => [t, t >= low && t < high ? 'ok' : 'dim'])) }],
        vars: { low, high, inversions, 'total so far': total }
      });
      return inversions;
    }

    const answer = sortCount(0, n);
    frames.push({
      note: n <= 1
        ? 'One number cannot be out of order with itself. The answer is 0.'
        : `The whole array is sorted, and every inversion was counted exactly once, at the merge where its two numbers met. Answer: ${answer}.`,
      arrays: [{ label: 'numbers (sorted)', values: [...numbers] }],
      vars: { inversions: answer },
      done: true,
      result: String(answer)
    });
    return frames;
  }
});
