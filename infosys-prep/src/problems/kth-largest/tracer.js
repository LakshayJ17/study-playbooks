TRACE.register('kth-largest', {
  inputs: [
    { id: 'k', label: 'k (we want the k-th biggest)', value: '2' },
    { id: 'numbers', label: 'numbers', value: '3 2 1 5 6 4' }
  ],
  run(inp, T) {
    const k = T.int(inp.k, 'k');
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(k >= 1 && k <= numbers.length, `k must be between 1 and ${numbers.length}, the count of numbers.`);
    const frames = [];
    const heap = [];   // kept sorted here so it is easy to read; a real heap only promises that heap[0] is the smallest

    const heapRow = (mark) => {
      const cls = {};
      if (mark != null) cls[mark] = 'cur';
      return { label: 'heap (smallest first)', values: heap.length ? [...heap] : ['-'], cls: heap.length ? cls : {} };
    };
    function look(i) {
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      if (i < numbers.length) cls[i] = 'cur';
      return { label: 'numbers', values: [...numbers], cls, ptrs: i < numbers.length ? { [i]: 'i' } : {} };
    }

    frames.push({
      note: `We have ${numbers.length} numbers and k = ${k}. We want the ${k}${k === 1 ? 'st' : k === 2 ? 'nd' : k === 3 ? 'rd' : 'th'} biggest: line the numbers up from biggest to smallest and take place ${k}. We read the numbers once, left to right. <b>heap</b> will hold the ${k} biggest number${k === 1 ? '' : 's'} seen so far. It is a <b>min-heap</b>: its smallest number is always at the front (heap[0]), ready to be thrown away. The player shows it in sorted order to keep it readable.`,
      arrays: [look(-1), heapRow(null)],
      vars: { k, 'len(heap)': 0 }
    });

    numbers.forEach((number, i) => {
      heap.push(number);
      heap.sort((first, second) => first - second);
      frames.push({
        note: `Position ${i} holds ${number}: push it into the heap. It now holds ${heap.length} number${heap.length === 1 ? '' : 's'}${heap.length > k ? `, one more than k = ${k}.` : (heap.length === k ? `, exactly k = ${k}.` : `, fewer than k = ${k}, so nothing is thrown away yet.`)}`,
        arrays: [look(i), heapRow(heap.indexOf(number))],
        vars: { number, k, 'len(heap)': heap.length }
      });
      if (heap.length > k) {
        const popped = heap.shift();
        frames.push({
          note: `The heap holds more than ${k}, so we pop (take out) its smallest, ${popped}. The other ${k} in the heap are all at least as big, so this ${popped} is not one of the ${k} biggest${popped === number ? ' (here it is the number we just pushed)' : ''}. heap[0] is now ${heap[0]}.`,
          arrays: [look(i), heapRow(0)],
          vars: { number, k, popped, 'heap[0]': heap[0] }
        });
      }
    });

    frames.push({
      note: `Every number has been seen. The heap holds the ${k} biggest: ${heap.join(', ')}. The smallest of them, heap[0] = <b>${heap[0]}</b>, is the ${k}${k === 1 ? 'st' : k === 2 ? 'nd' : k === 3 ? 'rd' : 'th'} biggest.`,
      arrays: [look(numbers.length), heapRow(0)],
      vars: { k, 'heap[0]': heap[0] },
      done: true,
      result: String(heap[0])
    });
    return frames;
  }
});
