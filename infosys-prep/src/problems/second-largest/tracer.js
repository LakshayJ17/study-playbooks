TRACE.register('second-largest', {
  inputs: [
    { id: 'numbers', label: 'numbers (each at least 1)', value: '10 35 1 12 35 1' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(numbers.every(v => v >= 1), 'Every number should be at least 1 (the code uses -1 to mean "none yet").');

    const frames = [];
    let largest = -1, second = -1;
    frames.push({
      note: `We want the second largest different value: the biggest number that is smaller than the largest. We walk the ${numbers.length} numbers once and keep two boxes: largest, and second (the biggest value below largest). Both start at -1, meaning "none yet". Every number is at least 1, so any real number beats -1.`,
      arrays: [{ label: 'numbers', values: [...numbers] }],
      vars: { largest, second }
    });

    numbers.forEach((number, i) => {
      const cls = {};
      for (let pos = 0; pos < i; pos++) cls[pos] = 'dim';
      let note;
      if (number > largest) {
        note = largest === -1
          ? `Position ${i} shows ${number}. It is the first number, so it is the largest so far: largest = ${number}. second stays ${second}.`
          : `Position ${i} shows ${number}, bigger than largest = ${largest}. The old largest, ${largest}, is now the biggest value below the new one, so it moves down: second = ${largest}. Then largest = ${number}.`;
        second = largest; largest = number;
        cls[i] = 'ok';
      } else if (number < largest && number > second) {
        note = `Position ${i} shows ${number}: smaller than largest = ${largest}, but bigger than second = ${second}. So it is the biggest value below the largest seen so far: second = ${number}.`;
        second = number;
        cls[i] = 'ok';
      } else if (number === largest) {
        note = `Position ${i} shows ${number}, equal to largest. It is just another copy of the largest, and we want a <b>different</b> value for second. Nothing changes.`;
        cls[i] = 'cur';
      } else {
        note = `Position ${i} shows ${number}, not bigger than second = ${second}, so it cannot be the second largest. Nothing changes.`;
        cls[i] = 'cur';
      }
      frames.push({
        note,
        arrays: [{ label: 'numbers', values: [...numbers], cls, ptrs: { [i]: 'i' } }],
        vars: { number, largest, second }
      });
    });

    const fin = {};
    numbers.forEach((v, pos) => { fin[pos] = v === second ? 'ans' : 'dim'; });
    frames.push({
      note: second === -1
        ? `Every number has been seen. second is still -1: all the numbers are equal (or there is only one), so there is no second largest value. Print -1.`
        : `Every number has been seen. The largest is ${largest} and the largest value below it is <b>${second}</b>. Print ${second}.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: fin }],
      vars: { largest, second },
      done: true,
      result: String(second)
    });
    return frames;
  }
});
