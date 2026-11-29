TRACE.register('trapping-rain', {
  inputs: [
    { id: 'h', label: 'h (wall heights)', value: '0 1 0 2 1 0 1 3 2 1 2 1' }
  ],
  run(inp, T) {
    const h = T.ints(inp.h, 'h');
    T.check(h.every(x => x >= 0), 'Heights cannot be negative.');
    T.check(h.length <= 14, 'Use 14 walls or fewer so the steps stay readable.');

    const n = h.length;
    const added = Array(n).fill('');   // water added at each spot (the code keeps only the sum, water)
    const frames = [];
    let L = 0, R = n - 1, left_max = 0, right_max = 0, water = 0;

    function snap(note, curIdx) {
      const c = {};
      for (let k = 0; k < n; k++) if (k < L || k > R) c[k] = 'dim';
      if (curIdx != null) c[curIdx] = 'cur';
      const wc = {};
      for (let k = 0; k < n; k++) if (added[k] !== '' && added[k] > 0) wc[k] = 'win';
      const p = {};
      if (L <= R) { p[L] = 'L'; p[R] = L === R ? 'L' : 'R'; }
      return {
        note,
        arrays: [
          { label: 'h (wall heights)', values: [...h], cls: c, ptrs: p },
          { label: 'water added at this spot', values: [...added], cls: wc }
        ],
        vars: { L, R, left_max, right_max, water }
      };
    }

    frames.push(snap(`L = 0 starts at the left end and R = ${n - 1} at the right end. left_max and right_max (the tallest walls seen so far from each side) start at 0, and so does water. Each step, the shorter side decides, so we work on the shorter side.`, null));

    while (L < R) {
      if (h[L] < h[R]) {
        const i = L;
        const before = left_max;
        left_max = Math.max(left_max, h[i]);
        const w = left_max - h[i];
        added[i] = w;
        water += w;
        const note = `h[L] = ${h[i]} is smaller than h[R] = ${h[R]}, so the left side decides. ` +
          (h[i] > before ? `${h[i]} is a new tallest wall on the left (left_max = ${left_max}), so left_max &minus; h[L] = 0: no water sits on it.` :
            `left_max is ${left_max}, so the water here is left_max &minus; h[L] = ${left_max} &minus; ${h[i]} = ${w}.`) +
          ` water = ${water}. Move L right.`;
        frames.push(snap(note, i));
        L++;
      } else {
        const i = R;
        const before = right_max;
        right_max = Math.max(right_max, h[i]);
        const w = right_max - h[i];
        added[i] = w;
        water += w;
        const note = `h[L] = ${h[L]} is at least h[R] = ${h[i]}, so the right side decides. ` +
          (h[i] > before ? `${h[i]} is a new tallest wall on the right (right_max = ${right_max}), so right_max &minus; h[R] = 0: no water sits on it.` :
            `right_max is ${right_max}, so the water here is right_max &minus; h[R] = ${right_max} &minus; ${h[i]} = ${w}.`) +
          ` water = ${water}. Move R left.`;
        frames.push(snap(note, i));
        R--;
      }
    }
    if (n > 0 && added[L] === '') added[L] = 0;

    const fin = snap(`L and R met at index ${L}. That spot is the tallest wall overall (or tied), so it holds no water. Total trapped water: water = ${water}.`, null);
    fin.arrays[0].cls = {};
    fin.done = true;
    fin.result = String(water);
    frames.push(fin);
    return frames;
  }
});
