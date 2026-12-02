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
      note: `Start with the first number, ${numbers[0]}. The best block ending here is just [${numbers[0]}], so ending_here = ${endingHere} and best = ${best}. The loop then starts at the second number. The teal cells are the block that ending_here adds up.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: blockCls(0, 0, 0), ptrs: { 0: 'i' } }],
      vars: { ending_here: endingHere, best }
    });

    const show = value => (value < 0 ? `(${value})` : `${value}`);   // show 1 + (-3), not 1 + -3
    for (let i = 1; i < numbers.length; i++) {
      const number = numbers[i];
      const extend = endingHere + number;
      let note;
      if (number > extend) {
        note = `Position ${i} shows ${number}. Extending gives ${endingHere} + ${show(number)} = ${extend}. Starting fresh gives ${number}. Fresh is bigger, because the old block had a negative total (${endingHere}). Drop the past and restart here.`;
        endingHere = number;
        start = i;
      } else {
        note = `Position ${i} shows ${number}. Extending gives ${endingHere} + ${show(number)} = ${extend}. Starting fresh gives ${number}. Extending is at least as good, so keep the block and add ${number}.`;
        endingHere = extend;
      }
      if (endingHere > best) {
        best = endingHere;
        bestStart = start;
        bestEnd = i;
        note += ` New record: best = ${best}.`;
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
      note: `Done. The best block runs from position ${bestStart} to position ${bestEnd}, and its total is ${best}.`,
      arrays: [{ label: 'numbers', values: [...numbers], cls: answer }],
      vars: { best },
      done: true,
      result: String(best)
    });
    return frames;
  }
});
