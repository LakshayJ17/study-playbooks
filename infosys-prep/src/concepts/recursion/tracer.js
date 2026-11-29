TRACE.register('recursion', {
  inputs: [
    { id: 'nums', label: 'nums (the numbers)', value: '1 2' }
  ],
  run(inp, T) {
    const nums = T.ints(inp.nums, 'Numbers');
    T.check(nums.length <= 4, 'Use 4 numbers or fewer. The subsets double with every number, so the steps grow fast.');

    const n = nums.length;
    const frames = [];
    const path = [];
    const choice = [];   // choice[k] = 'take' or 'leave' for the numbers decided so far
    const found = [];
    const fmt = arr => '{' + arr.join(' ') + '}';

    const numbersRow = (i) => {
      const cls = {};
      for (let k = 0; k < Math.min(i, n); k++) cls[k] = choice[k] === 'take' ? 'ok' : 'dim';
      if (i < n) cls[i] = 'cur';
      const row = { label: 'nums', values: [...nums], cls };
      if (i < n) row.ptrs = { [i]: 'i' };
      return row;
    };
    const arrays = (i, newest) => {
      const a = [numbersRow(i)];
      if (found.length) {
        const c = {};
        if (newest) c[found.length - 1] = 'ok';
        a.push({ label: 'out (finished subsets)', values: [...found], cls: c, idx: false });
      }
      return a;
    };

    frames.push({
      note: `For each number we make one decision: take it or leave it. ${n} decision${n === 1 ? '' : 's'} give 2<sup>${n}</sup> = ${2 ** n} subsets. The stack shows the numbers taken on the current path. Green numbers are taken, grey ones are left out.`,
      arrays: arrays(0, false),
      stack: { label: 'path', values: [] },
      vars: { i: 0, 'subsets in out': 0 }
    });

    function solve(i) {
      if (i === n) {
        found.push(fmt(path));
        frames.push({
          note: `Base case: all ${n} numbers are decided. Record the subset <b>${fmt(path)}</b>, then return to the call that is waiting above us.`,
          arrays: arrays(i, true),
          stack: { label: 'path', values: [...path] },
          vars: { i, 'subsets in out': found.length }
        });
        return;
      }
      path.push(nums[i]);
      choice[i] = 'take';
      frames.push({
        note: `In solve(${i}), first choice: <b>take nums[${i}] = ${nums[i]}</b>. Push it on the path, then call solve(${i + 1}) to decide the next number.`,
        arrays: arrays(i, false),
        stack: { label: 'path', values: [...path] },
        vars: { i, 'subsets in out': found.length }
      });
      solve(i + 1);
      path.pop();
      choice[i] = 'leave';
      frames.push({
        note: `Back in solve(${i}). Undo the choice: pop ${nums[i]} off the path. This is the <b>backtrack</b>. Second choice: <b>leave ${nums[i]}</b> out and call solve(${i + 1}) again.`,
        arrays: arrays(i, false),
        stack: { label: 'path', values: [...path] },
        vars: { i, 'subsets in out': found.length }
      });
      solve(i + 1);
    }
    solve(0);

    frames.push({
      note: `Every route has been tried. out holds all ${found.length} subsets, from the full set down to the empty set {}. The program prints them one per line, in this order.`,
      arrays: [{ label: 'out (finished subsets)', values: [...found], cls: Object.fromEntries(found.map((_, k) => [k, 'ans'])), idx: false }],
      stack: { label: 'path', values: [] },
      vars: { 'subsets in out': found.length },
      done: true,
      result: found.join(' ')
    });
    return frames;
  }
});
