TRACE.register('kadane', {
  inputs: [
    { id: 'a', label: 'a (numbers)', value: '-2 1 -3 4 -1 2 1 -5 4' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'Numbers');
    T.check(a.length >= 1, 'Type at least one number.');
    T.check(a.length <= 14, 'Use 14 numbers or fewer so the steps stay readable.');

    const frames = [];
    let cur = a[0], best = a[0];
    let start = 0, bestL = 0, bestR = 0;

    function winCls(l, r, at) {
      const c = {};
      for (let k = l; k <= r; k++) c[k] = 'win';
      c[at] = 'cur';
      return c;
    }

    frames.push({
      note: `Start with the first number, ${a[0]}. The best block ending here is just [${a[0]}], so cur = ${cur} and best = ${best}. The loop then starts at the second number. The teal cells are the block that cur adds up.`,
      arrays: [{ label: 'a (numbers)', values: [...a], cls: winCls(0, 0, 0), ptrs: { 0: 'i' } }],
      vars: { cur, best }
    });

    const br = v => (v < 0 ? `(${v})` : `${v}`);   // show 1 + (-3), not 1 + -3
    for (let i = 1; i < a.length; i++) {
      const x = a[i];
      const extend = cur + x;
      let note;
      if (x > extend) {
        note = `x = a[${i}] = ${x}. Extending gives ${cur} + ${br(x)} = ${extend}. Starting fresh gives ${x}. Fresh is bigger, because the old block had a negative total (${cur}). Drop the past and restart here.`;
        cur = x;
        start = i;
      } else {
        note = `x = a[${i}] = ${x}. Extending gives ${cur} + ${br(x)} = ${extend}. Starting fresh gives ${x}. Extending is at least as good, so keep the block and add ${x}.`;
        cur = extend;
      }
      if (cur > best) {
        best = cur;
        bestL = start;
        bestR = i;
        note += ` New record: best = ${best}.`;
      } else {
        note += ` cur = ${cur} does not beat best = ${best}.`;
      }
      frames.push({
        note,
        arrays: [{ label: 'a (numbers)', values: [...a], cls: winCls(start, i, i), ptrs: { [i]: 'i' } }],
        vars: { i, x, cur, best }
      });
    }

    const ans = {};
    for (let k = bestL; k <= bestR; k++) ans[k] = 'ans';
    frames.push({
      note: `Done. The best block is from index ${bestL} to ${bestR}, and its total is ${best}.`,
      arrays: [{ label: 'a (numbers)', values: [...a], cls: ans }],
      vars: { best },
      done: true,
      result: String(best)
    });
    return frames;
  }
});
