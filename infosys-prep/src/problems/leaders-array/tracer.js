TRACE.register('leaders-array', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '16 17 4 3 5 2' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    const n = numbers.length;
    const frames = [];
    const isLeader = {};

    function look(i, mark) {
      const cls = {};
      for (let j = i + 1; j < n; j++) cls[j] = isLeader[j] ? 'ok' : 'dim';
      if (i >= 0) cls[i] = mark || 'cur';
      return { label: 'numbers', values: [...numbers], cls, ptrs: i >= 0 ? { [i]: 'i' } : {} };
    }

    const leaders = [numbers[n - 1]];
    let biggest = numbers[n - 1];
    isLeader[n - 1] = true;
    frames.push({
      note: `We have ${n} number${n === 1 ? '' : 's'} in a row. A leader is a number strictly bigger than every number to its right, and we want all of them. We walk from the right end. The last number, ${numbers[n - 1]}, has nothing to its right, so it is always a leader. leaders = [${numbers[n - 1]}] and <b>biggest</b> = ${biggest}: the biggest number to the right of the next position we look at. Now we walk left.`,
      arrays: [look(n - 1, 'ok')],
      vars: { biggest, leaders: leaders.join(' ') }
    });

    for (let i = n - 2; i >= 0; i--) {
      if (numbers[i] > biggest) {
        const old = biggest;
        leaders.push(numbers[i]);
        biggest = numbers[i];
        isLeader[i] = true;
        frames.push({
          note: `Position ${i} holds ${numbers[i]}. It is bigger than biggest = ${old}, the biggest number to its right, so it is bigger than <b>everything</b> to its right. It is a leader. It is also the new biggest for the positions further left, so biggest becomes ${biggest}.`,
          arrays: [look(i, 'ok')],
          vars: { i, 'numbers[i]': numbers[i], biggest, leaders: leaders.join(' ') }
        });
      } else {
        frames.push({
          note: `Position ${i} holds ${numbers[i]}. It is not bigger than biggest = ${biggest}, and that ${biggest} sits somewhere to its right. So ${numbers[i]} is not a leader, and biggest stays ${biggest}.`,
          arrays: [look(i, 'bad')],
          vars: { i, 'numbers[i]': numbers[i], biggest, leaders: leaders.join(' ') }
        });
      }
    }

    const found = leaders.join(' ');
    leaders.reverse();
    const fin = {};
    for (let j = 0; j < n; j++) fin[j] = isLeader[j] ? 'ans' : 'dim';
    frames.push({
      note: `The walk is over. We found the leaders right to left: ${found}. Reversed, in the row's own order, they are <b>${leaders.join(' ')}</b>.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: fin }],
      vars: { leaders: leaders.join(' ') },
      done: true,
      result: leaders.join(' ')
    });
    return frames;
  }
});
