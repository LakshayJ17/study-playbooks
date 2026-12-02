TRACE.register('three-sum', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '0 -2 1 -1 2 -2 3' }
  ],
  run(inp, T) {
    const raw = T.ints(inp.numbers, 'numbers');
    T.check(raw.length >= 3, 'Type at least 3 numbers.');
    T.check(raw.length <= 9, 'Use 9 numbers or fewer so the steps stay readable.');

    const sorted = [...raw].sort((one, other) => one - other);
    const n = sorted.length;
    const frames = [];
    const found = [];

    function ptrs(i, left, right) {
      const marks = { [i]: 'i' };
      if (left < right) { marks[left] = 'left'; marks[right] = 'right'; } else if (left === right) marks[left] = 'left right';
      return marks;
    }
    function cls(i, left, right, mark) {
      const c = {};
      for (let j = 0; j < i; j++) c[j] = 'dim';
      c[i] = 'cur';
      for (let j = left; j <= right && j < n; j++) c[j] = 'win';
      if (mark) { c[left] = mark; c[right] = mark; c[i] = mark === 'ok' ? 'ok' : 'cur'; }
      return c;
    }
    const foundTable = () => (found.length ? { title: 'triplets', rowLabels: found.map((_, k) => String(k + 1)), colLabels: ['1st', '2nd', '3rd'], cells: found.map(triplet => [...triplet]) } : null);

    frames.push({
      note: `The numbers are ${raw.join(' ')}. We want every different triplet: three numbers at three different positions that add up to 0, each set of values listed once. Sort first: ${raw.join(' ')} becomes ${sorted.join(' ')}. Equal numbers now sit side by side, and the two pointers can tell "too small" from "too big".`,
      arrays: [{ label: 'numbers (sorted)', values: [...sorted] }]
    });

    for (let i = 0; i < n - 2; i++) {
      if (i > 0 && sorted[i] === sorted[i - 1]) {
        frames.push({
          note: `i = ${i}: numbers[${i}] = ${sorted[i]} is the same as numbers[${i - 1}]. Every triplet starting with ${sorted[i]} was already found, so skip this i.`,
          arrays: [{ label: 'numbers (sorted)', values: [...sorted], cls: cls(i, n, -1), ptrs: { [i]: 'i' } }],
          table: foundTable(),
          vars: { i, 'numbers[i]': sorted[i] }
        });
        continue;
      }
      let left = i + 1, right = n - 1;
      frames.push({
        note: `i = ${i}: fix numbers[${i}] = ${sorted[i]} as the first number. Now find pairs in the teal part with numbers[left] + numbers[right] = ${-sorted[i]}. left = ${left}, right = ${right}.`,
        arrays: [{ label: 'numbers (sorted)', values: [...sorted], cls: cls(i, left, right), ptrs: ptrs(i, left, right) }],
        table: foundTable(),
        vars: { i, 'numbers[i]': sorted[i], left, right }
      });
      while (left < right) {
        const total = sorted[i] + sorted[left] + sorted[right];
        const sum = `${sorted[i]} + ${sorted[left]} + ${sorted[right]} = ${total}`;
        if (total < 0) {
          frames.push({ note: `total = ${sum}, less than 0. Too small: only a bigger middle number can help, so left moves right.`,
            arrays: [{ label: 'numbers (sorted)', values: [...sorted], cls: cls(i, left, right, 'cmp'), ptrs: ptrs(i, left, right) }], table: foundTable(), vars: { i, left, right, total } });
          left++;
        } else if (total > 0) {
          frames.push({ note: `total = ${sum}, more than 0. Too big: only a smaller last number can help, so right moves left.`,
            arrays: [{ label: 'numbers (sorted)', values: [...sorted], cls: cls(i, left, right, 'cmp'), ptrs: ptrs(i, left, right) }], table: foundTable(), vars: { i, left, right, total } });
          right--;
        } else {
          found.push([sorted[i], sorted[left], sorted[right]]);
          const c = cls(i, left, right, 'ok');
          const marks = ptrs(i, left, right);
          left++; right--;
          let skipped = 0;
          while (left < right && sorted[left] === sorted[left - 1]) { left++; skipped++; }
          frames.push({ note: `total = ${sum}. Found the triplet (${sorted[i]}, ${found[found.length - 1][1]}, ${found[found.length - 1][2]}). Move both pointers inwards${skipped ? `, and skip ${skipped} more cop${skipped === 1 ? 'y' : 'ies'} of ${found[found.length - 1][1]}` : ''}: left = ${left}, right = ${right}.`,
            arrays: [{ label: 'numbers (sorted)', values: [...sorted], cls: c, ptrs: marks }], table: foundTable(), vars: { i, left, right, total } });
        }
      }
    }

    const result = String(found.length);
    frames.push({
      note: found.length
        ? `Every first number has been tried. There ${found.length === 1 ? 'is' : 'are'} <b>${found.length}</b> different triplet${found.length === 1 ? '' : 's'}. Print the count, then each triplet on its own line, in the order found (already smallest first).`
        : 'Every first number has been tried and no three numbers add up to 0. Print 0.',
      arrays: [{ label: 'numbers (sorted)', values: [...sorted], cls: Object.fromEntries(sorted.map((_, j) => [j, 'dim'])) }],
      table: foundTable(),
      vars: { 'len(triplets)': found.length },
      done: true,
      result: found.length ? `${result} (${found.map(t => t.join(' ')).join('; ')})` : result
    });
    return frames;
  }
});
