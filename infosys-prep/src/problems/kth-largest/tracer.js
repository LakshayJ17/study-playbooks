TRACE.register('kth-largest', {
  inputs: [
    { id: 'k', label: 'k (which biggest)', value: '2' },
    { id: 'a', label: 'a (the numbers)', value: '3 2 1 5 6 4' }
  ],
  run(inp, T) {
    const k = T.int(inp.k, 'k');
    const a = T.ints(inp.a, 'a');
    T.check(a.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(k >= 1 && k <= a.length, `k must be between 1 and ${a.length}, the count of numbers.`);
    const frames = [];
    const heap = [];   // kept sorted here so it is easy to read; a real heap only promises that heap[0] is the smallest

    const heapArr = (hl) => {
      const cls = {};
      if (hl != null) cls[hl] = 'cur';
      return { label: 'heap (smallest first)', values: heap.length ? [...heap] : ['-'], cls: heap.length ? cls : {} };
    };
    function look(i) {
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      if (i < a.length) cls[i] = 'cur';
      return { label: 'a', values: [...a], cls, ptrs: i < a.length ? { [i]: 'x' } : {} };
    }

    frames.push({
      note: `<code>heap</code> will hold the ${k} biggest number${k === 1 ? '' : 's'} seen so far. It is a <b>min-heap</b>: its smallest number is always at the front (<code>heap[0]</code>), ready to be thrown away. The player shows it in sorted order to keep it readable.`,
      arrays: [look(-1), heapArr(null)],
      vars: { k, 'len(heap)': 0 }
    });

    a.forEach((x, i) => {
      heap.push(x);
      heap.sort((p, q) => p - q);
      frames.push({
        note: `<code>x</code> = ${x}: push it into <code>heap</code>. It now holds ${heap.length} number${heap.length === 1 ? '' : 's'}${heap.length > k ? `, one more than k = ${k}.` : (heap.length === k ? `, exactly k = ${k}.` : `, fewer than k = ${k}, so nothing is thrown away yet.`)}`,
        arrays: [look(i), heapArr(heap.indexOf(x))],
        vars: { x, k, 'len(heap)': heap.length }
      });
      if (heap.length > k) {
        const out = heap.shift();
        frames.push({
          note: `Too many: pop the smallest, ${out}. The other ${k} in the heap are all at least as big, so this ${out} is not one of the ${k} biggest${out === x ? ' (here it is the number we just pushed)' : ''}. <code>heap[0]</code> is now ${heap[0]}.`,
          arrays: [look(i), heapArr(0)],
          vars: { x, k, popped: out, 'heap[0]': heap[0] }
        });
      }
    });

    frames.push({
      note: `Every number has been seen. <code>heap</code> holds the ${k} biggest: ${heap.join(', ')}. The smallest of them, <code>heap[0]</code> = <b>${heap[0]}</b>, is the ${k}${k === 1 ? 'st' : k === 2 ? 'nd' : k === 3 ? 'rd' : 'th'} biggest.`,
      arrays: [look(a.length), heapArr(0)],
      vars: { k, 'heap[0]': heap[0] },
      done: true,
      result: String(heap[0])
    });
    return frames;
  }
});
