TRACE.register('trapping-rain', {
  inputs: [
    { id: 'heights', label: 'heights (of the walls, left to right)', value: '0 1 0 2 1 0 1 3 2 1 2 1' }
  ],
  run(inp, T) {
    const h = T.ints(inp.heights, 'heights');
    T.check(h.every(height => height >= 0), 'Heights cannot be negative.');
    T.check(h.length <= 14, 'Use 14 walls or fewer so the steps stay readable.');

    const n = h.length;
    const added = Array(n).fill('');   // water added at each position (the code keeps only the sum, water)
    const frames = [];
    let left = 0, right = n - 1, left_max = 0, right_max = 0, water = 0;

    function snap(note, curIdx) {
      const c = {};
      for (let k = 0; k < n; k++) if (k < left || k > right) c[k] = 'dim';
      if (curIdx != null) c[curIdx] = 'cur';
      const wc = {};
      for (let k = 0; k < n; k++) if (added[k] !== '' && added[k] > 0) wc[k] = 'win';
      const marks = {};
      if (left <= right) { marks[left] = 'left'; marks[right] = left === right ? 'left' : 'right'; }
      return {
        note,
        arrays: [
          { label: 'heights', values: [...h], cls: c, ptrs: marks },
          { label: 'water added at this position', values: [...added], cls: wc }
        ],
        vars: { left, right, left_max, right_max, water }
      };
    }

    frames.push(snap(`The walls have heights ${h.join(', ')}, from left to right. We want the total water trapped on top of them. left = 0 starts at the left end and right = ${n - 1} at the right end. left_max and right_max (the tallest walls seen so far from each side) start at 0, and so does water. Each step, the lower side decides the water level, so we work on the lower side.`, null));

    while (left < right) {
      if (h[left] < h[right]) {
        const i = left;
        const before = left_max;
        left_max = Math.max(left_max, h[i]);
        const here = left_max - h[i];
        added[i] = here;
        water += here;
        const note = `heights[left] = ${h[i]} is smaller than heights[right] = ${h[right]}, so the left side decides. ` +
          (h[i] > before ? `${h[i]} is a new tallest wall on the left (left_max = ${left_max}), so left_max &minus; heights[left] = 0: no water sits on it.` :
            `left_max is ${left_max}, so the water here is left_max &minus; heights[left] = ${left_max} &minus; ${h[i]} = ${here}.`) +
          ` water = ${water}. Move left one step right.`;
        frames.push(snap(note, i));
        left++;
      } else {
        const i = right;
        const before = right_max;
        right_max = Math.max(right_max, h[i]);
        const here = right_max - h[i];
        added[i] = here;
        water += here;
        const note = `heights[left] = ${h[left]} is at least heights[right] = ${h[i]}, so the right side decides. ` +
          (h[i] > before ? `${h[i]} is a new tallest wall on the right (right_max = ${right_max}), so right_max &minus; heights[right] = 0: no water sits on it.` :
            `right_max is ${right_max}, so the water here is right_max &minus; heights[right] = ${right_max} &minus; ${h[i]} = ${here}.`) +
          ` water = ${water}. Move right one step left.`;
        frames.push(snap(note, i));
        right--;
      }
    }
    if (n > 0 && added[left] === '') added[left] = 0;

    const fin = snap(`left and right met at position ${left}. That wall is the tallest overall (or tied), so it holds no water. Total trapped water: water = ${water}.`, null);
    fin.arrays[0].cls = {};
    fin.done = true;
    fin.result = String(water);
    frames.push(fin);
    return frames;
  }
});
