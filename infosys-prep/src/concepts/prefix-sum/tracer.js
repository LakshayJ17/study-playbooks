TRACE.register('prefix-sum', {
  inputs: [
    { id: 'nums', label: 'nums (the numbers)', value: '3 1 4 1 5 9' },
    { id: 'left', label: 'left (first position of the range, from 0)', value: '2' },
    { id: 'right', label: 'right (last position of the range, included)', value: '4' }
  ],
  run(inp, T) {
    const nums = T.ints(inp.nums, 'nums');
    const left = T.int(inp.left, 'left');
    const right = T.int(inp.right, 'right');
    T.check(nums.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(left >= 0 && right < nums.length && left <= right, `Pick 0 ≤ left ≤ right ≤ ${nums.length - 1}.`);

    const n = nums.length;
    const frames = [];
    const prefix = [0];                // prefix[i] = the sum of the first i numbers
    const blank = () => prefix.concat(Array(n + 1 - prefix.length).fill(''));

    frames.push({
      note: 'We make a prefix array one longer than the input. prefix[0] = 0 means "the sum of zero numbers". prefix[i] will be the sum of the first i numbers.',
      arrays: [
        { label: 'nums', values: [...nums] },
        { label: 'prefix', values: blank(), cls: { 0: 'ok' } }
      ],
      vars: { n, 'prefix[0]': 0 }
    });

    for (let i = 0; i < n; i++) {
      prefix.push(prefix[i] + nums[i]);
      frames.push({
        note: `prefix[${i + 1}] = prefix[${i}] + nums[${i}] = ${prefix[i]} + ${nums[i]} = ${prefix[i + 1]}. It is the total of the first ${i + 1} number${i ? 's' : ''}.`,
        arrays: [
          { label: 'nums', values: [...nums], cls: { [i]: 'cur' }, ptrs: { [i]: 'i' } },
          { label: 'prefix', values: blank(), cls: { [i]: 'cmp', [i + 1]: 'ok' } }
        ],
        vars: { i, 'prefix[i + 1]': prefix[i + 1] }
      });
    }

    const range = {};
    for (let p = left; p <= right; p++) range[p] = 'win';
    const ends = left === right ? { [left]: 'left right' } : { [left]: 'left', [right]: 'right' };
    frames.push({
      note: `Now the question: what is the sum of nums[${left}] to nums[${right}]? Instead of adding them one by one, we look up two prefix values.`,
      arrays: [
        { label: 'nums', values: [...nums], cls: range, ptrs: ends },
        { label: 'prefix', values: [...prefix] }
      ],
      vars: { left, right }
    });

    const answer = prefix[right + 1] - prefix[left];
    frames.push({
      note: `prefix[${right + 1}] = ${prefix[right + 1]} is the total up to and including nums[${right}]. prefix[${left}] = ${prefix[left]} is the total of everything before nums[${left}]. Subtract: ${prefix[right + 1]} − ${prefix[left]} = ${answer}.`,
      arrays: [
        { label: 'nums', values: [...nums], cls: range, ptrs: ends },
        { label: 'prefix', values: [...prefix], cls: { [left]: 'cur', [right + 1]: 'ans' } }
      ],
      vars: { left, right, 'prefix[right + 1]': prefix[right + 1], 'prefix[left]': prefix[left], 'prefix[right + 1] - prefix[left]': answer }
    });

    frames.push({
      note: `The sum of nums[${left}..${right}] is ${answer}. Building the prefix array took one pass; every later question takes just one subtraction.`,
      arrays: [
        { label: 'nums', values: [...nums], cls: range },
        { label: 'prefix', values: [...prefix], cls: { [left]: 'cur', [right + 1]: 'ans' } }
      ],
      vars: { 'prefix[right + 1] - prefix[left]': answer },
      done: true,
      result: String(answer)
    });
    return frames;
  }
});
