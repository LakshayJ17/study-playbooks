TRACE.register('leaders-array', {
  inputs: [
    { id: 'a', label: 'a (the numbers)', value: '16 17 4 3 5 2' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'a');
    T.check(a.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    const n = a.length;
    const frames = [];
    const isLeader = {};

    function look(i, mark) {
      const cls = {};
      for (let j = i + 1; j < n; j++) cls[j] = isLeader[j] ? 'ok' : 'dim';
      if (i >= 0) cls[i] = mark || 'cur';
      return { label: 'a', values: [...a], cls, ptrs: i >= 0 ? { [i]: 'i' } : {} };
    }

    const leaders = [a[n - 1]];
    let best = a[n - 1];
    isLeader[n - 1] = true;
    frames.push({
      note: `The last number, ${a[n - 1]}, has nothing to its right, so it is always a leader. <code>leaders</code> = [${a[n - 1]}] and <code>best</code> = ${best}: the biggest number seen so far. Now walk left.`,
      arrays: [look(n - 1, 'ok')],
      vars: { best, leaders: leaders.join(' ') }
    });

    for (let i = n - 2; i >= 0; i--) {
      if (a[i] > best) {
        const old = best;
        leaders.push(a[i]);
        best = a[i];
        isLeader[i] = true;
        frames.push({
          note: `<code>a[${i}]</code> = ${a[i]} is bigger than <code>best</code> = ${old}, so it is bigger than <b>everything</b> to its right. It is a leader. <code>best</code> becomes ${best}.`,
          arrays: [look(i, 'ok')],
          vars: { i, 'a[i]': a[i], best, leaders: leaders.join(' ') }
        });
      } else {
        frames.push({
          note: `<code>a[${i}]</code> = ${a[i]} is not bigger than <code>best</code> = ${best}. The number ${best} sits to its right, so ${a[i]} is not a leader.`,
          arrays: [look(i, 'bad')],
          vars: { i, 'a[i]': a[i], best, leaders: leaders.join(' ') }
        });
      }
    }

    const found = leaders.join(' ');
    leaders.reverse();
    const fin = {};
    for (let j = 0; j < n; j++) fin[j] = isLeader[j] ? 'ans' : 'dim';
    frames.push({
      note: `The walk is over. We found the leaders right to left: ${found}. Reversed, in the array's own order, they are <b>${leaders.join(' ')}</b>.`,
      arrays: [{ label: 'a', values: [...a], cls: fin }],
      vars: { leaders: leaders.join(' ') },
      done: true,
      result: leaders.join(' ')
    });
    return frames;
  }
});
