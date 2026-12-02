TRACE.register('range-and', {
  inputs: [
    { id: 'low', label: 'low', value: '5' },
    { id: 'high', label: 'high', value: '7' }
  ],
  run(inp, T) {
    let low = T.int(inp.low, 'low');
    let high = T.int(inp.high, 'high');
    T.check(low >= 0 && high >= 0, 'Use numbers that are 0 or more.');
    T.check(low <= high, 'low must be less than or equal to high.');
    T.check(high <= 1023, 'Keep high at 1023 or less so the binary rows stay short (the idea is the same for big numbers).');

    const width = Math.max(1, high.toString(2).length);
    const binary = value => value.toString(2).padStart(width, '0').split('');
    const lowStart = low, highStart = high;
    const frames = [];
    let shift = 0;

    function rows(note, chopped) {
      // show the starting numbers at full width: chopped tail digits grey, digits that still disagree red
      const tail = {};
      for (let pos = 0; pos < width; pos++) {
        if (pos >= width - chopped) tail[pos] = 'dim';
      }
      const lowBits = binary(lowStart), highBits = binary(highStart);
      const lowCls = Object.assign({}, tail), highCls = Object.assign({}, tail);
      for (let pos = 0; pos < width - chopped; pos++) {
        if (lowBits[pos] !== highBits[pos]) { lowCls[pos] = 'bad'; highCls[pos] = 'bad'; }
      }
      return {
        note,
        arrays: [
          { label: `low = ${lowStart}`, values: lowBits, cls: lowCls, idx: false },
          { label: `high = ${highStart}`, values: highBits, cls: highCls, idx: false }
        ],
        vars: { low, high, shift }
      };
    }

    frames.push(rows(`Write low and high in binary. Red digits are where they still disagree. Grey digits will be the ones we have chopped off.`, 0));

    while (low < high) {
      const oldLow = low, oldHigh = high;
      low >>= 1;
      high >>= 1;
      shift++;
      frames.push(rows(`${oldLow} is less than ${oldHigh}, so the range holds an even number, and the last digit of the answer is 0. Chop the last digit off both: low = ${low}, high = ${high}, shift = ${shift}.` +
        (low < high ? ' low is still less than high, so we keep going.' : ' Now they are equal. The digits left are the part low and high share.'), shift));
    }

    const answer = low << shift;
    const answerBits = binary(answer);
    const answerCls = {};
    for (let pos = 0; pos < width; pos++) answerCls[pos] = pos < width - shift ? 'ans' : 'dim';
    frames.push({
      note: shift === 0
        ? `low already equals high, so nothing changes. The answer is ${answer}.`
        : `Put the chopped digits back as ${shift} zero${shift === 1 ? '' : 's'}: ${low} &lt;&lt; ${shift} = ${answer}. In binary that is ${answer.toString(2)}.`,
      arrays: [{ label: `low << shift = ${answer}`, values: answerBits, cls: answerCls, idx: false }],
      vars: { low, shift, 'low << shift': answer },
      done: true,
      result: String(answer)
    });
    return frames;
  }
});
