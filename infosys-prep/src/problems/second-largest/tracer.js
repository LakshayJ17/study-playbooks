TRACE.register('second-largest', {
  inputs: [
    { id: 'a', label: 'a (the numbers, each at least 1)', value: '10 35 1 12 35 1' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'a');
    T.check(a.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(a.every(v => v >= 1), 'Every number should be at least 1 (the code uses -1 to mean "none yet").');

    const frames = [];
    let first = -1, second = -1;
    frames.push({
      note: 'first = -1 and second = -1 mean "none yet". Every number is at least 1, so any real number beats -1.',
      arrays: [{ label: 'a', values: [...a] }],
      vars: { first, second }
    });

    a.forEach((x, i) => {
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      let note;
      if (x > first) {
        note = first === -1
          ? `x = ${x}. It is the first number, so it is the largest so far: first = ${x}. second stays ${second}.`
          : `x = ${x} is bigger than first = ${first}. The old largest drops to runner-up: second = ${first}, and first = ${x}.`;
        second = first; first = x;
        cls[i] = 'ok';
      } else if (x < first && x > second) {
        note = `x = ${x} is smaller than first = ${first} but bigger than second = ${second}. It is a better runner-up: second = ${x}.`;
        second = x;
        cls[i] = 'ok';
      } else if (x === first) {
        note = `x = ${x} equals first. It is just another copy of the largest, and we want a <b>different</b> value for second. Nothing changes.`;
        cls[i] = 'cur';
      } else {
        note = `x = ${x} is not bigger than second = ${second}, so it cannot be the runner-up. Nothing changes.`;
        cls[i] = 'cur';
      }
      frames.push({
        note,
        arrays: [{ label: 'a', values: [...a], cls, ptrs: { [i]: 'x' } }],
        vars: { x, first, second }
      });
    });

    const fin = {};
    a.forEach((v, j) => { fin[j] = v === second ? 'ans' : 'dim'; });
    frames.push({
      note: second === -1
        ? `Every number has been seen. second is still -1: all the numbers are equal (or there is only one), so there is no second largest value. Print -1.`
        : `Every number has been seen. The largest is ${first} and the largest value below it is <b>${second}</b>. Print ${second}.`,
      arrays: [{ label: 'a', values: [...a], cls: fin }],
      vars: { first, second },
      done: true,
      result: String(second)
    });
    return frames;
  }
});
