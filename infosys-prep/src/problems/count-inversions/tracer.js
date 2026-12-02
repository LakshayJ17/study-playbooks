TRACE.register('count-inversions', {
  inputs: [
    { id: 'numbers', label: 'numbers (the list, in its given order)', value: '5 3 2 4 1' }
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
      note: `The list is ${numbers.join(', ')}. We want to count the inversions: pairs where a bigger number stands before a smaller one. Merge sort cuts the list into halves, sorts each half the same way, then merges the two sorted halves. While merging, it counts the crossing pairs: a bigger number in the left half before a smaller one in the right half.`,
      arrays: [{ label: 'numbers', values: [...numbers] }],
      vars: { n, inversions: 0 }
    });

    const span = (first, last) => (first === last ? `position ${first}` : `positions ${first} to ${last}`);

    function sortCount(low, high) {
      if (high - low <= 1) return 0;
      const mid = Math.floor((low + high) / 2);
      let inversions = sortCount(low, mid) + sortCount(mid, high);
      for (let t = low; t < high; t++) merged[t] = '';
      const leftTxt = numbers.slice(low, mid).join(', ');
      const rightTxt = numbers.slice(mid, high).join(', ');
      frames.push({
        note: `Now we merge the left half, ${span(low, mid - 1)} holding ${leftTxt} (teal), with the right half, ${span(mid, high - 1)} holding ${rightTxt} (outlined). Both halves are already sorted. inversions starts at ${inversions}: the inversions already found inside the two halves.`,
        arrays: view(low, mid, high, low, mid),
        vars: { low, mid, high, inversions, 'total so far': total }
      });
      let i = low, j = mid, slot = low;
      while (i < mid && j < high) {
        let note;
        const i0 = i, j0 = j, slot0 = slot;           // the positions compared in this step
        if (numbers[i] <= numbers[j]) {
          merged[slot] = numbers[i];
          note = `The front of the left half is ${numbers[i]} (numbers[i]) and the front of the right half is ${numbers[j]} (numbers[j]). ${numbers[i]} is not bigger, so the left number ${numbers[i]} goes next into merged. Taking a left number makes no new inversion.`;
          i++;
        } else {
          merged[slot] = numbers[j];
          const added = mid - i;
          const bigger = numbers.slice(i, mid).join(', ');
          note = `The front of the left half is ${numbers[i]} (numbers[i]) and the front of the right half is ${numbers[j]} (numbers[j]). ${numbers[j]} is smaller, so it goes next into merged. It is smaller than every left number still waiting (${bigger}), so each of them makes a crossing pair with it: inversions += mid &minus; i = ${mid} &minus; ${i} = <b>${added}</b>.`;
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
        note: (rest.length ? `One half is used up, so the rest (${rest.join(', ')}) is copied as it is. ` : '') +
          `Positions ${low} to ${high - 1} are now sorted: ${numbers.slice(low, high).join(', ')}. This part has ${inversions} inversion${inversions === 1 ? '' : 's'} in total (inside its two halves plus the crossing pairs).`,
        arrays: [{ label: 'numbers', values: [...numbers], cls: Object.fromEntries(T.range(n).map(t => [t, t >= low && t < high ? 'ok' : 'dim'])) }],
        vars: { low, high, inversions, 'total so far': total }
      });
      return inversions;
    }

    const answer = sortCount(0, n);
    frames.push({
      note: n <= 1
        ? 'One number cannot be out of order with itself. The answer is 0.'
        : `The whole list is sorted. Every inversion was counted exactly once, at the one merge where its two numbers were in different halves. Answer: ${answer}.`,
      arrays: [{ label: 'numbers (sorted)', values: [...numbers] }],
      vars: { inversions: answer },
      done: true,
      result: String(answer)
    });
    return frames;
  }
});
