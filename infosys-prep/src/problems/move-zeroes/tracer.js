TRACE.register('move-zeroes', {
  inputs: [
    { id: 'a', label: 'a (the numbers)', value: '0 1 0 3 12 0 5' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'a');
    T.check(a.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    const n = a.length;
    const frames = [];
    let w = 0;

    function look(i) {
      const cls = {};
      for (let j = 0; j < w; j++) cls[j] = 'ok';           // finished non-zeros
      for (let j = w; j < i; j++) cls[j] = 'dim';          // zeros waiting between w and i
      if (i < n) cls[i] = 'cur';
      const ptrs = {};
      if (i < n) ptrs[i] = 'i';
      if (w < n) ptrs[w] = (i === w ? 'i,w' : 'w');
      return { label: 'a', values: [...a], cls, ptrs };
    }

    frames.push({
      note: '<code>w</code> is the next place that should get a non-zero number. It starts at 0. <code>i</code> walks every place from left to right. Green = non-zeros already in their final place, grey = zeros waiting.',
      arrays: [look(0)],
      vars: { n, w }
    });

    for (let i = 0; i < n; i++) {
      if (a[i] === 0) {
        frames.push({
          note: `<code>a[${i}]</code> is 0. Nothing to move: <code>i</code> goes on, <code>w</code> stays at ${w}, so this place can be filled later.`,
          arrays: [look(i)],
          vars: { i, w, 'a[i]': a[i] }
        });
        continue;
      }
      const before = w;
      const x = a[i];
      if (i === w) {
        frames.push({
          note: `<code>a[${i}]</code> = ${x} is not 0, and <code>i</code> = <code>w</code> = ${w}: it is already in the right place. Swapping it with itself changes nothing. <code>w</code> becomes ${w + 1}.`,
          arrays: [look(i)],
          vars: { i, w, 'a[i]': x }
        });
      } else {
        frames.push({
          note: `<code>a[${i}]</code> = ${x} is not 0. It belongs at place <code>w</code> = ${w}, which holds a 0. We swap <code>a[${w}]</code> and <code>a[${i}]</code>.`,
          arrays: [look(i)],
          vars: { i, w, 'a[i]': x }
        });
      }
      [a[w], a[i]] = [a[i], a[w]];
      w++;
      if (i !== before) {
        const cls = {};
        for (let j = 0; j < w; j++) cls[j] = 'ok';
        for (let j = w; j <= i; j++) cls[j] = 'dim';
        frames.push({
          note: `After the swap, ${x} sits at place ${before} and the 0 moved up to place ${i}. <code>w</code> becomes ${w}. Places 0 to ${w - 1} hold the non-zeros in their old order.`,
          arrays: [{ label: 'a', values: [...a], cls, ptrs: w < n ? { [w]: 'w' } : {} }],
          vars: { i, w }
        });
      }
    }

    const fin = {};
    for (let j = 0; j < n; j++) fin[j] = j < w ? 'ans' : 'dim';
    frames.push({
      note: `<code>i</code> has visited every place. The ${w} non-zero number${w === 1 ? '' : 's'} fill places 0 to ${w - 1} in their old order, and the ${n - w} zero${n - w === 1 ? '' : 's'} fill the rest. Print the array.`,
      arrays: [{ label: 'a', values: [...a], cls: fin }],
      vars: { w },
      done: true,
      result: a.join(' ')
    });
    return frames;
  }
});
