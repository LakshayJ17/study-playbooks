TRACE.register('move-zeroes', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '0 1 0 3 12 0 5' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    const n = numbers.length;
    const frames = [];
    let write = 0;

    function look(i) {
      const cls = {};
      for (let j = 0; j < write; j++) cls[j] = 'ok';           // finished non-zeros
      for (let j = write; j < i; j++) cls[j] = 'dim';          // zeros waiting between write and i
      if (i < n) cls[i] = 'cur';
      const ptrs = {};
      if (i < n) ptrs[i] = 'i';
      if (write < n) ptrs[write] = (i === write ? 'i,w' : 'w');
      return { label: 'numbers (w = write)', values: [...numbers], cls, ptrs };
    }

    frames.push({
      note: '<code>write</code> (marked w) is the next position that should get a non-zero number. It starts at 0. <code>i</code> reads every position from left to right. Green = non-zeros already in their final position, grey = zeros waiting.',
      arrays: [look(0)],
      vars: { n, write }
    });

    for (let i = 0; i < n; i++) {
      if (numbers[i] === 0) {
        frames.push({
          note: `Position ${i} holds 0. Nothing to move: <code>i</code> goes on, and <code>write</code> stays at ${write}, so that position can be filled later.`,
          arrays: [look(i)],
          vars: { i, write, 'numbers[i]': numbers[i] }
        });
        continue;
      }
      const before = write;
      const number = numbers[i];
      if (i === write) {
        frames.push({
          note: `Position ${i} holds ${number}, not 0, and <code>i</code> = <code>write</code> = ${write}: it is already in the right position. Swapping it with itself changes nothing. <code>write</code> becomes ${write + 1}.`,
          arrays: [look(i)],
          vars: { i, write, 'numbers[i]': number }
        });
      } else {
        frames.push({
          note: `Position ${i} holds ${number}, not 0. It belongs at position <code>write</code> = ${write}, which holds a 0. We swap the two.`,
          arrays: [look(i)],
          vars: { i, write, 'numbers[i]': number }
        });
      }
      [numbers[write], numbers[i]] = [numbers[i], numbers[write]];
      write++;
      if (i !== before) {
        const cls = {};
        for (let j = 0; j < write; j++) cls[j] = 'ok';
        for (let j = write; j <= i; j++) cls[j] = 'dim';
        frames.push({
          note: `After the swap, ${number} sits at position ${before} and the 0 moved up to position ${i}. <code>write</code> becomes ${write}. Positions 0 to ${write - 1} hold the non-zeros in their old order.`,
          arrays: [{ label: 'numbers (w = write)', values: [...numbers], cls, ptrs: write < n ? { [write]: 'w' } : {} }],
          vars: { i, write }
        });
      }
    }

    const finished = {};
    for (let j = 0; j < n; j++) finished[j] = j < write ? 'ans' : 'dim';
    frames.push({
      note: `<code>i</code> has read every position. The ${write} non-zero number${write === 1 ? '' : 's'} fill positions 0 to ${write - 1} in their old order, and the ${n - write} zero${n - write === 1 ? '' : 's'} fill the rest. Print the numbers.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: finished }],
      vars: { write },
      done: true,
      result: numbers.join(' ')
    });
    return frames;
  }
});
