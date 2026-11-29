TRACE.register('range-and', {
  inputs: [
    { id: 'l', label: 'L', value: '5' },
    { id: 'r', label: 'R', value: '7' }
  ],
  run(inp, T) {
    let L = T.int(inp.l, 'L');
    let R = T.int(inp.r, 'R');
    T.check(L >= 0 && R >= 0, 'Use numbers that are 0 or more.');
    T.check(L <= R, 'L must be less than or equal to R.');
    T.check(R <= 1023, 'Keep R at 1023 or less so the binary rows stay short (the idea is the same for big numbers).');

    const width = Math.max(1, R.toString(2).length);
    const bits = x => x.toString(2).padStart(width, '0').split('');
    const L0 = L, R0 = R;
    const frames = [];
    let shift = 0;

    function rows(note, chopped, extraVars) {
      // show the original-width rows with chopped tail bits dimmed and the kept prefix highlighted
      const c = {};
      for (let k = 0; k < width; k++) {
        if (k >= width - chopped) c[k] = 'dim';
      }
      const lb = bits(L0), rb = bits(R0);
      const lc = Object.assign({}, c), rc = Object.assign({}, c);
      for (let k = 0; k < width - chopped; k++) {
        if (lb[k] !== rb[k]) { lc[k] = 'bad'; rc[k] = 'bad'; }
      }
      return {
        note,
        arrays: [
          { label: `L = ${L0}`, values: lb, cls: lc, idx: false },
          { label: `R = ${R0}`, values: rb, cls: rc, idx: false }
        ],
        vars: Object.assign({ L, R, shift }, extraVars || {})
      };
    }

    frames.push(rows(`Write L and R in binary. Red bits are where they still disagree. Grey bits will be the ones we have chopped off.`, 0));

    while (L < R) {
      const oldL = L, oldR = R;
      L >>= 1;
      R >>= 1;
      shift++;
      frames.push(rows(`${oldL} is less than ${oldR}, so the last bit becomes 0 somewhere in the range. Chop it off both: L = ${L}, R = ${R}, shift = ${shift}.` +
        (L < R ? ' L is still less than R, so we keep going.' : ' Now they are equal. The remaining bits are the common prefix.'), shift));
    }

    const ans = L << shift;
    const ab = bits(ans);
    const ac = {};
    for (let k = 0; k < width; k++) ac[k] = k < width - shift ? 'ans' : 'dim';
    frames.push({
      note: shift === 0
        ? `L already equals R, so nothing changes. The answer is ${ans}.`
        : `Pad the prefix back with ${shift} zero${shift === 1 ? '' : 's'}: ${L} &lt;&lt; ${shift} = ${ans}. In binary that is ${ans.toString(2)}.`,
      arrays: [{ label: `L << shift = ${ans}`, values: ab, cls: ac, idx: false }],
      vars: { L, shift, 'L << shift': ans },
      done: true,
      result: String(ans)
    });
    return frames;
  }
});
