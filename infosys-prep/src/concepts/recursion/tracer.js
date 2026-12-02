TRACE.register('recursion', {
  inputs: [
    { id: 'nums', label: 'nums (the numbers)', value: '1 2' }
  ],
  run(inp, T) {
    const nums = T.ints(inp.nums, 'nums');
    T.check(nums.length <= 4, 'Use 4 numbers or fewer. The subsets double with every number, so the steps grow fast.');

    const n = nums.length;
    const frames = [];
    const path = [];
    const choice = [];   // choice[p] = 'take' or 'leave' for the number at position p
    const subsets = [];  // finished subsets, as text
    const asText = list => '{' + list.join(' ') + '}';

    const numbersRow = (i) => {
      const cls = {};
      for (let p = 0; p < Math.min(i, n); p++) cls[p] = choice[p] === 'take' ? 'ok' : 'dim';
      if (i < n) cls[i] = 'cur';
      const row = { label: 'nums', values: [...nums], cls };
      if (i < n) row.ptrs = { [i]: 'i' };
      return row;
    };
    const arrays = (i, newest) => {
      const rows = [numbersRow(i)];
      if (subsets.length) {
        const cls = {};
        if (newest) cls[subsets.length - 1] = 'ok';
        rows.push({ label: 'subsets (finished)', values: [...subsets], cls, idx: false });
      }
      return rows;
    };

    frames.push({
      note: `For each number we make one decision: take it or leave it. ${n} decision${n === 1 ? '' : 's'} give 2<sup>${n}</sup> = ${2 ** n} subsets. The stack shows path: the numbers taken on the current route. Green numbers are taken, grey ones are left out.`,
      arrays: arrays(0, false),
      stack: { label: 'path', values: [] },
      vars: { i: 0, 'subsets found': 0 }
    });

    function solve(i) {
      if (i === n) {
        subsets.push(asText(path));
        frames.push({
          note: `Base case: all ${n} numbers are decided. Record the subset <b>${asText(path)}</b>, then return to the call that is waiting above us.`,
          arrays: arrays(i, true),
          stack: { label: 'path', values: [...path] },
          vars: { i, 'subsets found': subsets.length }
        });
        return;
      }
      path.push(nums[i]);
      choice[i] = 'take';
      frames.push({
        note: `In solve(${i}), first choice: <b>take nums[${i}] = ${nums[i]}</b>. Push it on the path, then call solve(${i + 1}) to decide the next number.`,
        arrays: arrays(i, false),
        stack: { label: 'path', values: [...path] },
        vars: { i, 'subsets found': subsets.length }
      });
      solve(i + 1);
      path.pop();
      choice[i] = 'leave';
      frames.push({
        note: `Back in solve(${i}). Undo the choice: pop ${nums[i]} off the path. This is the <b>backtrack</b>. Second choice: <b>leave ${nums[i]}</b> out and call solve(${i + 1}) again.`,
        arrays: arrays(i, false),
        stack: { label: 'path', values: [...path] },
        vars: { i, 'subsets found': subsets.length }
      });
      solve(i + 1);
    }
    solve(0);

    frames.push({
      note: `Every route has been tried. subsets holds all ${subsets.length} of them, from the full set down to the empty set {}. The program prints them one per line, in this order.`,
      arrays: [{ label: 'subsets (finished)', values: [...subsets], cls: Object.fromEntries(subsets.map((_, p) => [p, 'ans'])), idx: false }],
      stack: { label: 'path', values: [] },
      vars: { 'subsets found': subsets.length },
      done: true,
      result: subsets.join(' ')
    });
    return frames;
  }
});
