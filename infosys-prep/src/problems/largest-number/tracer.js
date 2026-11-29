TRACE.register('largest-number', {
  inputs: [
    { id: 'nums', label: 'nums (the numbers)', value: '3 30 34 5 9' }
  ],
  run(inp, T) {
    const vals = T.ints(inp.nums, 'nums');
    T.check(vals.length >= 1, 'Type at least one number.');
    T.check(vals.length <= 7, 'Use 7 numbers or fewer so the steps stay readable.');
    T.check(vals.every(x => x >= 0), 'Use non-negative numbers for this problem.');

    const nums = vals.map(String);   // the code keeps them as strings
    const frames = [];
    frames.push({
      note: 'nums holds every number as text. We sort with one rule: a goes before b when a + b (glued) is bigger than b + a. Insertion sort lets us see each comparison.',
      arrays: [{ label: 'nums', values: [...nums] }],
      vars: { n: nums.length }
    });

    for (let i = 1; i < nums.length; i++) {
      let j = i;
      while (j > 0) {
        const a = nums[j - 1], b = nums[j];
        const ab = a + b, ba = b + a;
        const swap = ba > ab;
        const cls = { [j - 1]: 'cmp', [j]: 'cur' };
        for (let x = i + 1; x < nums.length; x++) cls[x] = 'dim';
        frames.push({
          note: swap
            ? `a = "${a}", b = "${b}" (b is the one on the right). b + a = "${ba}" is bigger than a + b = "${ab}", so b should come first. Swap them.`
            : `a = "${a}", b = "${b}". a + b = "${ab}" is at least b + a = "${ba}", so a stays in front and b is in its place.`,
          arrays: [{ label: 'nums', values: [...nums], cls, ptrs: { [j - 1]: 'a', [j]: 'b' } }],
          vars: { a, b, 'a + b': ab, 'b + a': ba }
        });
        if (!swap) break;
        [nums[j - 1], nums[j]] = [nums[j], nums[j - 1]];
        j--;
      }
    }

    let result = nums.join('');
    if (result[0] === '0') result = '0';
    const all = {};
    nums.forEach((_, k) => { all[k] = 'ans'; });
    frames.push({
      note: `Sorted. Glue them in this order: result = "${nums.join('')}".${nums.join('')[0] === '0' ? ' It starts with 0, so every number was 0 and we print just 0.' : ' It does not start with 0, so we print it.'}`,
      done: true,
      result,
      arrays: [{ label: 'nums', values: [...nums], cls: all }],
      vars: { result }
    });
    return frames;
  }
});
