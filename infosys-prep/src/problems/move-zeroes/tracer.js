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
      note: `The row is ${numbers.join(' ')}. We must move every 0 to the end and keep the other numbers in their old order. <code>i</code> reads every position from left to right. <code>write</code> (marked w) is the next free position at the front for a number that is not 0; it starts at 0. Green = kept numbers already in their final place, grey = zeros waiting.`,
      arrays: [look(0)],
      vars: { n, write }
    });

    for (let i = 0; i < n; i++) {
      if (numbers[i] === 0) {
        frames.push({
          note: `Position ${i} holds 0. A zero is skipped: <code>i</code> moves on, and <code>write</code> stays at ${write}, so that place can be filled by the next number that is not 0.`,
          arrays: [look(i)],
          vars: { i, write, 'numbers[i]': numbers[i] }
        });
        continue;
      }
      const before = write;
      const number = numbers[i];
      if (i === write) {
        frames.push({
          note: `Position ${i} holds ${number}, which is not 0. ${write} kept number${write === 1 ? ' came' : 's came'} before it, so it belongs at position <code>write</code> = ${write}, and it is already there. Swapping it with itself changes nothing. <code>write</code> goes up to ${write + 1}.`,
          arrays: [look(i)],
          vars: { i, write, 'numbers[i]': number }
        });
      } else {
        frames.push({
          note: `Position ${i} holds ${number}, which is not 0. ${write} kept number${write === 1 ? ' came' : 's came'} before it, so it belongs at position <code>write</code> = ${write}, which holds a waiting 0. We swap the two.`,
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
          note: `After the swap, ${number} sits at position ${before} and the 0 moved up to position ${i}. <code>write</code> goes up to ${write}. Positions 0 to ${write - 1} now hold the kept numbers in their old order.`,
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
