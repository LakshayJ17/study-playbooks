TRACE.register('two-pointers', {
  inputs: [
    { id: 'nums', label: 'nums (sorted numbers, smallest first)', value: '1 2 4 7 11 15' },
    { id: 'target', label: 'target (the sum we want)', value: '15' }
  ],
  run(inp, T) {
    const nums = T.ints(inp.nums, 'nums');
    const target = T.int(inp.target, 'target');
    T.check(nums.length >= 2, 'Give at least 2 numbers.');
    T.check(nums.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    for (let i = 1; i < nums.length; i++) {
      T.check(nums[i - 1] <= nums[i], 'The numbers must be sorted from smallest to largest. Two pointers only works on sorted data.');
    }

    const frames = [];
    let left = 0, right = nums.length - 1;
    const dropped = {};                 // positions ruled out for good (grey)
    const view = (extra) => Object.assign({}, dropped, extra);
    const ptrs = () => ({ [left]: 'left', [right]: 'right' });

    frames.push({
      note: `left starts at the smallest number (${nums[left]}), right at the largest (${nums[right]}). We want two numbers that add up to ${target}.`,
      arrays: [{ label: 'nums', values: [...nums], cls: view({ [left]: 'cur', [right]: 'cur' }), ptrs: ptrs() }],
      vars: { left, right, target }
    });

    let found = null;
    while (left < right) {
      const total = nums[left] + nums[right];
      if (total === target) {
        found = [left, right];
        frames.push({
          note: `total = nums[left] + nums[right] = ${nums[left]} + ${nums[right]} = ${total}. That is exactly the target, so we found the pair.`,
          arrays: [{ label: 'nums', values: [...nums], cls: view({ [left]: 'ans', [right]: 'ans' }), ptrs: ptrs() }],
          vars: { left, right, total, target }
        });
        break;
      }
      if (total > target) {
        frames.push({
          note: `total = nums[left] + nums[right] = ${nums[left]} + ${nums[right]} = ${total}, which is bigger than ${target}. Even the smallest partner is too much for ${nums[right]}, so ${nums[right]} can never be part of the answer. right moves one step left.`,
          arrays: [{ label: 'nums', values: [...nums], cls: view({ [left]: 'cmp', [right]: 'bad' }), ptrs: ptrs() }],
          vars: { left, right, total, target }
        });
        dropped[right] = 'dim';
        right--;
      } else {
        frames.push({
          note: `total = nums[left] + nums[right] = ${nums[left]} + ${nums[right]} = ${total}, which is smaller than ${target}. Even the biggest partner is not enough for ${nums[left]}, so ${nums[left]} can never be part of the answer. left moves one step right.`,
          arrays: [{ label: 'nums', values: [...nums], cls: view({ [left]: 'bad', [right]: 'cmp' }), ptrs: ptrs() }],
          vars: { left, right, total, target }
        });
        dropped[left] = 'dim';
        left++;
      }
      if (left < right) {
        frames.push({
          note: `Now left points at ${nums[left]} and right points at ${nums[right]}. Grey cells are ruled out for good.`,
          arrays: [{ label: 'nums', values: [...nums], cls: view({ [left]: 'cur', [right]: 'cur' }), ptrs: ptrs() }],
          vars: { left, right, target }
        });
      }
    }

    if (found) {
      frames.push({
        note: `Answer: positions ${found[0]} and ${found[1]} (numbers ${nums[found[0]]} and ${nums[found[1]]}). The code prints "${found[0]} ${found[1]}". We needed only one pass, never a double loop.`,
        arrays: [{ label: 'nums', values: [...nums], cls: view({ [found[0]]: 'ans', [found[1]]: 'ans' }), ptrs: { [found[0]]: 'left', [found[1]]: 'right' } }],
        vars: { left: found[0], right: found[1] },
        done: true,
        result: `${found[0]} ${found[1]}`
      });
    } else {
      frames.push({
        note: `left and right met, and every number was ruled out. No pair adds up to ${target}, so the code prints -1.`,
        arrays: [{ label: 'nums', values: [...nums], cls: Object.fromEntries(nums.map((_, p) => [p, 'dim'])) }],
        vars: { target },
        done: true,
        result: '-1'
      });
    }
    return frames;
  }
});
