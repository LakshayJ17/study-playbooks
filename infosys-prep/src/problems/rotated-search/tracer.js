TRACE.register('rotated-search', {
  inputs: [
    { id: 'numbers', label: 'numbers (a sorted list, cut and turned; all different)', value: '15 18 22 29 3 7 9 12' },
    { id: 'target', label: 'target', value: '9' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'Numbers');
    const target = T.int(inp.target, 'Target');
    T.check(numbers.length <= 16, 'Use 16 numbers or fewer so the steps stay readable.');
    T.check(new Set(numbers).size === numbers.length, 'All numbers must be different in this problem.');
    let drops = 0;
    for (let i = 0; i + 1 < numbers.length; i++) if (numbers[i] > numbers[i + 1]) drops++;
    T.check(drops === 0 || (drops === 1 && numbers[numbers.length - 1] < numbers[0]),
      'This is not a rotated sorted list. It should be one sorted run, or two sorted runs where every number in the second run is smaller than the first number, like 15 18 22 29 3 7 9 12.');

    const n = numbers.length;
    const frames = [];
    let low = 0, high = n - 1, answer = -1;

    function cls(mid, sortedFrom, sortedTo) {
      const c = {};
      for (let k = 0; k < n; k++) c[k] = (k >= low && k <= high) ? 'win' : 'dim';
      if (sortedFrom != null) for (let k = sortedFrom; k <= sortedTo; k++) c[k] = 'cmp';
      if (mid != null) c[mid] = 'cur';
      return c;
    }
    function ptrs(mid) {
      const p = {};
      p[low] = 'low';
      p[high] = low === high ? 'low' : 'high';
      if (mid != null) p[mid] = 'mid';
      return p;
    }

    let dropNote = 'This list was never turned, so it is one sorted run.';
    for (let i = 0; i + 1 < n; i++) {
      if (numbers[i] > numbers[i + 1]) dropNote = `The drop is between ${numbers[i]} and ${numbers[i + 1]}. On each side of it the numbers are sorted.`;
    }
    frames.push({
      note: `This is a sorted list that was cut at one point and turned. We want the position of target = ${target}, or -1 if it is not there, using about log n looks. ${dropNote} The teal area (positions low to high) is where ${target} could still be: right now, the whole list.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: cls(null), ptrs: ptrs(null) }],
      vars: { target, low, high, answer }
    });

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      let note = `The search area is positions ${low} to ${high}. Its middle is mid = (${low} + ${high}) // 2 = ${mid}, and position ${mid} holds ${numbers[mid]}. `;
      if (numbers[mid] === target) {
        answer = mid;
        const c = cls(null);
        c[mid] = 'ans';
        frames.push({
          note: note + `That is our target. answer = ${mid}, and we stop.`,
          arrays: [{ label: 'numbers', values: [...numbers], cls: c, ptrs: ptrs(mid) }],
          vars: { low, high, mid, answer }
        });
        break;
      }
      let c, p = ptrs(mid);
      if (numbers[low] <= numbers[mid]) {
        c = cls(mid, low, mid);
        note += `It is not ${target}. numbers[low] = ${numbers[low]} is at most numbers[mid] = ${numbers[mid]}, so the left half, from ${numbers[low]} up to ${numbers[mid]}, has no drop. It is sorted (dashed outline), so its first number is its smallest and its last is its biggest. `;
        if (numbers[low] <= target && target < numbers[mid]) {
          note += `${target} lies between ${numbers[low]} and ${numbers[mid]}, so it can only be in this left half. Keep it: high = ${mid - 1}.`;
          high = mid - 1;
        } else {
          note += `${target} is not between ${numbers[low]} and ${numbers[mid]}, so it cannot be in the left half. Throw it away: low = ${mid + 1}.`;
          low = mid + 1;
        }
      } else {
        c = cls(mid, mid, high);
        note += `It is not ${target}. numbers[low] = ${numbers[low]} is bigger than numbers[mid] = ${numbers[mid]}, so the drop is in the left half. There is only one drop, so the right half, from ${numbers[mid]} up to ${numbers[high]}, is sorted (dashed outline). `;
        if (numbers[mid] < target && target <= numbers[high]) {
          note += `${target} lies between ${numbers[mid]} and ${numbers[high]}, so it can only be in this right half. Keep it: low = ${mid + 1}.`;
          low = mid + 1;
        } else {
          note += `${target} is not between ${numbers[mid]} and ${numbers[high]}, so it cannot be in the right half. Throw it away: high = ${mid - 1}.`;
          high = mid - 1;
        }
      }
      frames.push({ note, arrays: [{ label: 'numbers', values: [...numbers], cls: c, ptrs: p }], vars: { low, high, mid, answer } });
    }

    const c = {};
    for (let k = 0; k < n; k++) c[k] = 'dim';
    if (answer >= 0) c[answer] = 'ans';
    frames.push({
      note: answer >= 0
        ? `${target} is at position ${answer}. We needed only ${frames.length - 1} look${frames.length - 1 === 1 ? '' : 's'} at the middle.`
        : `low (${low}) has passed high (${high}), so the search area is empty. ${target} is not in the list, so the answer is -1.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: c }],
      vars: { answer },
      done: true,
      result: String(answer)
    });
    return frames;
  }
});
