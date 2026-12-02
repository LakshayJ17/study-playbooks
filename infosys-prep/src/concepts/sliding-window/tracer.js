TRACE.register('sliding-window', {
  inputs: [
    { id: 'nums', label: 'nums (positive numbers)', value: '2 1 5 1 3 2' },
    { id: 'limit', label: 'limit (window_sum must stay at most this)', value: '7' }
  ],
  run(inp, T) {
    const nums = T.ints(inp.nums, 'nums');
    const limit = T.int(inp.limit, 'limit');
    T.check(nums.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(nums.every(value => value > 0), 'Use positive numbers only. Sliding window on sums breaks with zero or negative numbers.');

    const frames = [];
    let left = 0, windowSum = 0, best = 0, bestLeft = 0, bestRight = -1;

    const cells = (from, to, extra) => {
      const c = {};
      for (let p = 0; p < from; p++) c[p] = 'dim';
      for (let p = from; p <= to; p++) c[p] = 'win';
      return Object.assign(c, extra || {});
    };
    const ptrs = (from, to) => {
      if (from > to) return { [to]: 'right' };
      if (from === to) return { [from]: 'left right' };
      return { [from]: 'left', [to]: 'right' };
    };

    frames.push({
      note: `The window starts empty (window_sum = 0). right will move one step at a time and add a number. If window_sum goes above ${limit}, left moves right to remove numbers.`,
      arrays: [{ label: 'nums', values: [...nums] }],
      vars: { left: 0, window_sum: 0, best: 0 }
    });

    for (let right = 0; right < nums.length; right++) {
      windowSum += nums[right];
      frames.push({
        note: `Expand: right moves to position ${right}, and nums[${right}] = ${nums[right]} comes into the window. window_sum is now ${windowSum}.` +
          (windowSum > limit ? ` That is more than ${limit}, so the window is too big.` : ` That is at most ${limit}, so the window is fine.`),
        arrays: [{ label: 'nums', values: [...nums], cls: cells(left, right, { [right]: windowSum > limit ? 'bad' : 'cur' }), ptrs: ptrs(left, right) }],
        vars: { left, right, window_sum: windowSum, best }
      });
      while (windowSum > limit) {
        const leaving = nums[left];
        windowSum -= leaving;
        left++;
        frames.push({
          note: `Shrink: nums[${left - 1}] = ${leaving} leaves from the left, and left moves to position ${left}. window_sum is now ${windowSum}.` +
            (windowSum > limit ? ' Still too big, so we shrink again.' : ' Now the window is valid again.'),
          arrays: [{ label: 'nums', values: [...nums], cls: cells(left, right, { [left - 1]: 'bad' }), ptrs: ptrs(left, right) }],
          vars: { left, right, window_sum: windowSum, best }
        });
      }
      const length = right - left + 1;
      if (length > best) {
        best = length; bestLeft = left; bestRight = right;
        frames.push({
          note: `The window from position ${left} to ${right} holds right - left + 1 = ${length} number${length === 1 ? '' : 's'}, with window_sum ${windowSum}. That is the longest valid window so far, so best = ${best}.`,
          arrays: [{ label: 'nums', values: [...nums], cls: cells(left, right, Object.fromEntries(T.range(length).map(p => [left + p, 'ok']))), ptrs: ptrs(left, right) }],
          vars: { left, right, window_sum: windowSum, best }
        });
      }
    }

    const finalCls = {};
    for (let p = bestLeft; p <= bestRight; p++) finalCls[p] = 'ans';
    frames.push({
      note: best
        ? `right reached the end. The longest window with sum at most ${limit} holds ${best} numbers (positions ${bestLeft} to ${bestRight}). left and right each moved at most ${nums.length} times, so this took O(n) steps.`
        : `Every single number is bigger than ${limit}, so no window is valid. The answer is 0.`,
      arrays: [{ label: 'nums', values: [...nums], cls: finalCls }],
      vars: { best },
      done: true,
      result: String(best)
    });
    return frames;
  }
});
