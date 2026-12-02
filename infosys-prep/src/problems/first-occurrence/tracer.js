TRACE.register('first-occurrence', {
  inputs: [
    { id: 'numbers', label: 'numbers (sorted from small to big)', value: '1 2 2 2 3 4 5' },
    { id: 'target', label: 'target (the value to find)', value: '2' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'Sorted numbers');
    const target = T.int(inp.target, 'Target');
    T.check(numbers.length <= 16, 'Use 16 numbers or fewer so the steps stay readable.');
    for (let i = 1; i < numbers.length; i++) {
      T.check(numbers[i - 1] <= numbers[i], 'The numbers must be sorted from small to big. Binary search only works on sorted data.');
    }

    const frames = [];
    let low = 0, high = numbers.length - 1, first = -1;

    function cls(mid, kind) {
      const marks = {};
      for (let k = 0; k < numbers.length; k++) marks[k] = (k >= low && k <= high) ? 'win' : 'dim';
      if (first >= 0) marks[first] = 'ok';
      if (mid != null) marks[mid] = kind || 'cur';
      return marks;
    }
    function ptrs(mid) {
      const labels = {};
      if (low <= high) { labels[low] = 'low'; labels[high] = low === high ? 'low' : 'high'; }
      if (mid != null) labels[mid] = 'mid';
      return labels;
    }

    frames.push({
      note: `The list is sorted from small to big, and we want the position of the first ${target}. The teal area, the positions from low to high, is where that first ${target} could still be. Right now it is the whole list. first = -1 means no ${target} found yet.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: cls(null), ptrs: ptrs(null) }],
      vars: { n: numbers.length, target, low, high, first }
    });

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      let note = `The search area is ${low === high ? 'position ' + low + ' only' : 'positions ' + low + ' to ' + high}. Its middle is mid = (${low} + ${high}) // 2 = ${mid}, which holds ${numbers[mid]}. `;
      const beforeCls = cls(mid, 'cur');
      const beforePtrs = ptrs(mid);
      if (numbers[mid] === target) {
        first = mid;
        note += `That equals ${target}, so save first = ${mid}. But an earlier ${target} might still exist to its left, so keep only the left part: high = ${mid - 1}.`;
        high = mid - 1;
      } else if (numbers[mid] < target) {
        note += `${numbers[mid]} is smaller than ${target}. The list is sorted, so everything at mid or to its left is too small. Keep only the right part: low = ${mid + 1}.`;
        low = mid + 1;
      } else {
        note += `${numbers[mid]} is bigger than ${target}. The list is sorted, so everything at mid or to its right is too big. Keep only the left part: high = ${mid - 1}.`;
        high = mid - 1;
      }
      frames.push({
        note,
        arrays: [{ label: 'numbers', values: [...numbers], cls: beforeCls, ptrs: beforePtrs }],
        vars: { low, high, mid, first }
      });
    }

    const marks = {};
    for (let k = 0; k < numbers.length; k++) marks[k] = 'dim';
    if (first >= 0) marks[first] = 'ans';
    frames.push({
      note: first >= 0
        ? `low (${low}) is now bigger than high (${high}), so the search area is empty. The last ${target} we saved is the first one: position ${first}.`
        : `low (${low}) is now bigger than high (${high}), so the search area is empty. We never saw ${target}, so the answer is -1.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: marks }],
      vars: { first },
      done: true,
      result: String(first)
    });
    return frames;
  }
});
