TRACE.register('kadane', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '-2 1 -3 4 -1 2 1 -5 4' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.length >= 1, 'Type at least one number.');
    T.check(numbers.length <= 14, 'Use 14 numbers or fewer so the steps stay readable.');

    const frames = [];
    let endingHere = numbers[0], best = numbers[0];
    let start = 0, bestStart = 0, bestEnd = 0;

    function blockCls(from, to, at) {
      const cls = {};
      for (let j = from; j <= to; j++) cls[j] = 'win';
      cls[at] = 'cur';
      return cls;
    }

    frames.push({
      note: `We have ${numbers.length} number${numbers.length === 1 ? '' : 's'}. A block is one or more numbers that sit next to each other, and we want the largest total any block can have. At each position we keep <b>ending_here</b>: the best total of a block that ends exactly there. We start with the first number, ${numbers[0]}: the only block ending here is ${numbers[0]} itself, so ending_here = ${endingHere} and best = ${best}. The teal cells are the block that ending_here adds up.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: blockCls(0, 0, 0), ptrs: { 0: 'i' } }],
      vars: { ending_here: endingHere, best }
    });

    const show = value => (value < 0 ? `(${value})` : `${value}`);   // show 1 + (-3), not 1 + -3
    for (let i = 1; i < numbers.length; i++) {
      const number = numbers[i];
      const extend = endingHere + number;
      let note;
      if (number > extend) {
        note = `Position ${i} holds ${number}. Carrying the old block on gives ${endingHere} + ${show(number)} = ${extend}. Starting a new block here gives ${number}. The new block is bigger, because the old block had a negative total (${endingHere}) that only drags ${number} down. So we restart here.`;
        endingHere = number;
        start = i;
      } else {
        note = `Position ${i} holds ${number}. Carrying the old block on gives ${endingHere} + ${show(number)} = ${extend}. Starting a new block here gives ${number}. Carrying on is at least as good, because the old block's total (${endingHere}) is not negative. So we keep the block and add ${number}.`;
        endingHere = extend;
      }
      if (endingHere > best) {
        best = endingHere;
        bestStart = start;
        bestEnd = i;
        note += ` ending_here = ${endingHere} is the biggest so far, so best = ${best}.`;
      } else {
        note += ` ending_here = ${endingHere} does not beat best = ${best}.`;
      }
      frames.push({
        note,
        arrays: [{ label: 'numbers', values: [...numbers], cls: blockCls(start, i, i), ptrs: { [i]: 'i' } }],
        vars: { i, number, ending_here: endingHere, best }
      });
    }

    const answer = {};
    for (let j = bestStart; j <= bestEnd; j++) answer[j] = 'ans';
    frames.push({
      note: `Every number has been used. The best block runs from position ${bestStart} to position ${bestEnd}, and its total is <b>${best}</b>.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: answer }],
      vars: { best },
      done: true,
      result: String(best)
    });
    return frames;
  }
});
