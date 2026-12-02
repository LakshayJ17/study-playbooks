TRACE.register('container-water', {
  inputs: [
    { id: 'heights', label: 'heights (how tall each pole is)', value: '2 7 3 6 4 8 1 5' }
  ],
  run(inp, T) {
    const heights = T.ints(inp.heights, 'Pole heights');
    T.check(heights.length >= 2, 'Give at least 2 poles. A tank needs two of them.');
    T.check(heights.length <= 14, 'Use 14 poles or fewer so the steps stay readable.');
    T.check(heights.every(level => level >= 0), 'Heights cannot be negative.');

    const n = heights.length;
    const frames = [];
    let left = 0, right = n - 1, best = 0, bestPair = '-';

    function snap(note, vars) {
      const marks = {};
      for (let k = 0; k < n; k++) marks[k] = (k < left || k > right) ? 'dim' : 'win';
      marks[left] = 'cur';
      marks[right] = 'cur';
      return {
        note,
        arrays: [{ label: 'heights', values: [...heights], cls: marks, ptrs: { [left]: 'left', [right]: 'right' } }],
        vars
      };
    }

    frames.push(snap(`There are ${n} poles, 1 metre apart. Two poles make a tank that holds (height of the shorter pole) &times; (distance between them), and we want the largest. The pointer left starts at the first pole and the pointer right at the last pole: the widest tank. best (the most water so far) starts at 0.`,
      { left, right, best }));

    while (left < right) {
      const width = right - left;
      const level = Math.min(heights[left], heights[right]);
      const water = level * width;
      const isNew = water > best;
      if (isNew) { best = water; bestPair = `${left} & ${right}`; }
      let note = `The poles at positions ${left} and ${right} have heights ${heights[left]} and ${heights[right]}. They are ${right} &minus; ${left} = ${width} apart (width). ` +
        `The water stops at the shorter pole, so level = ${level}. water = level &times; width = ${level} &times; ${width} = ${water}. ` +
        (isNew ? `That is a new best.` : `best stays ${best}.`);
      const shorterIsLeft = heights[left] < heights[right];
      const side = shorterIsLeft ? 'left' : 'right';
      const cap = level === 0
        ? `holds 0 water, because the water can never rise above 0`
        : `holds at most ${level} &times; ${width - 1} = ${level * (width - 1)}, which is less than ${water}`;
      if (width === 1) {
        note += ` This was the last pair: moving either pointer makes the two pointers meet.`;
      } else if (heights[left] === heights[right]) {
        note += ` Both poles are ${level} tall. Any narrower tank using either of them ${cap}. So we can throw one away. The code throws away the right pole: the right pointer moves one step left.`;
      } else {
        note += ` The ${side} pole (height ${level}) is the shorter one. Any narrower tank using it ${cap}. So it has given its best, and we throw it away: ` +
          (shorterIsLeft ? `the left pointer moves one step right.` : `the right pointer moves one step left.`);
      }
      frames.push(snap(note, { left, right, width, level, water, best }));
      if (shorterIsLeft) left++; else right--;
    }

    const marks = {};
    const parts = bestPair === '-' ? [] : bestPair.split(' & ').map(Number);
    for (let k = 0; k < n; k++) marks[k] = 'dim';
    parts.forEach(k => { marks[k] = 'ans'; });
    frames.push({
      note: parts.length
        ? `The two pointers met, so every pole has been thrown away after giving its best tank. The best tank uses the poles at positions ${parts[0]} and ${parts[1]}: it holds ${best}.`
        : `The two pointers met. Every tank held 0 water (a pole of height 0 was always the shorter one), so the answer is 0.`,
      arrays: [{ label: 'heights', values: [...heights], cls: marks }],
      vars: { left, right, best },
      done: true,
      result: String(best)
    });
    return frames;
  }
});
