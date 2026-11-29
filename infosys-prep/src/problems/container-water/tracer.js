TRACE.register('container-water', {
  inputs: [
    { id: 'h', label: 'h (pole heights)', value: '2 7 3 6 4 8 1 5' }
  ],
  run(inp, T) {
    const h = T.ints(inp.h, 'Pole heights');
    T.check(h.length >= 2, 'Give at least 2 poles. A tank needs two of them.');
    T.check(h.length <= 14, 'Use 14 poles or fewer so the steps stay readable.');
    T.check(h.every(x => x >= 0), 'Heights cannot be negative.');

    const n = h.length;
    const frames = [];
    let L = 0, R = n - 1, best = 0, bestPair = '-';

    function snap(note, vars) {
      const c = {};
      for (let k = 0; k < n; k++) c[k] = (k < L || k > R) ? 'dim' : 'win';
      c[L] = 'cur';
      c[R] = 'cur';
      return {
        note,
        arrays: [{ label: 'h (pole heights)', values: [...h], cls: c, ptrs: { [L]: 'L', [R]: 'R' } }],
        vars
      };
    }

    frames.push(snap(`L starts at the first pole and R at the last pole. This is the widest tank we can make. best starts at 0.`,
      { L, R, best }));

    while (L < R) {
      const width = R - L;
      const height = Math.min(h[L], h[R]);
      const area = height * width;
      const isNew = area > best;
      if (isNew) { best = area; bestPair = `${L} & ${R}`; }
      let note = `Poles ${L} and ${R} have heights ${h[L]} and ${h[R]}. Width = ${R} - ${L} = ${width}. ` +
        `The water stops at the shorter pole: height = ${height}. Water = height &times; width = ${height} &times; ${width} = ${area}. ` +
        (isNew ? `That is a new best.` : `best stays ${best}.`);
      const shorterIsLeft = h[L] < h[R];
      const side = shorterIsLeft ? 'left' : 'right';
      const cap = height === 0
        ? `holds 0 water, because the water can never rise above 0`
        : `holds at most ${height} &times; ${width - 1} = ${height * (width - 1)}, which is less than ${area}`;
      if (width === 1) {
        note += ` This was the last pair: moving any pointer makes L meet R.`;
      } else if (h[L] === h[R]) {
        note += ` Both poles are ${height} tall. Any narrower tank using either of them ${cap}. So we can drop one. We drop the right one: R moves left.`;
      } else {
        note += ` The ${side} pole (${height}) is shorter. Any narrower tank using it ${cap}. So it has given its best: ` +
          (shorterIsLeft ? `L moves right.` : `R moves left.`);
      }
      frames.push(snap(note, { L, R, width, height, 'height * width': area, best }));
      if (shorterIsLeft) L++; else R--;
    }

    const c = {};
    const parts = bestPair === '-' ? [] : bestPair.split(' & ').map(Number);
    for (let k = 0; k < n; k++) c[k] = 'dim';
    parts.forEach(k => { c[k] = 'ans'; });
    frames.push({
      note: parts.length
        ? `L and R met, so every pole has been dropped. The best tank uses poles ${parts[0]} and ${parts[1]}: it holds ${best}.`
        : `L and R met. Every tank held 0 water (a zero-height pole was always the shorter one), so the answer is 0.`,
      arrays: [{ label: 'h (pole heights)', values: [...h], cls: c }],
      vars: { L, R, best },
      done: true,
      result: String(best)
    });
    return frames;
  }
});
