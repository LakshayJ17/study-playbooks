TRACE.register('first-occurrence', {
  inputs: [
    { id: 'numbers', label: 'numbers (sorted)', value: '1 2 2 2 3 4 5' },
    { id: 'target', label: 'target', value: '2' }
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
      note: `We search for ${target}. The teal area (positions low to high) is where the first ${target} could still be. Right now that is the whole list. first = -1 means none found yet.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: cls(null), ptrs: ptrs(null) }],
      vars: { n: numbers.length, target, low, high, first }
    });

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      let note = `mid = (${low} + ${high}) / 2 = ${mid}. numbers[${mid}] = ${numbers[mid]}. `;
      const beforeCls = cls(mid, 'cur');
      const beforePtrs = ptrs(mid);
      if (numbers[mid] === target) {
        first = mid;
        note += `It equals ${target}. Save first = ${mid}, but an earlier ${target} might exist, so search the left half: high = ${mid - 1}.`;
        high = mid - 1;
      } else if (numbers[mid] < target) {
        note += `${numbers[mid]} is smaller than ${target}, so everything at mid or to its left is too small. Move right: low = ${mid + 1}.`;
        low = mid + 1;
      } else {
        note += `${numbers[mid]} is bigger than ${target}, so everything at mid or to its right is too big. Move left: high = ${mid - 1}.`;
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
        ? `low (${low}) has passed high (${high}), so the search area is empty. The first ${target} is at position ${first}.`
        : `low (${low}) has passed high (${high}), so the search area is empty. We never saw ${target}, so the answer is -1.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: marks }],
      vars: { first },
      done: true,
      result: String(first)
    });
    return frames;
  }
});
