TRACE.register('lis-bitwise', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '17 16 12 2 8 17 17' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.length <= 10, 'Use 10 numbers or fewer so the steps stay readable.');
    T.check(numbers.every(number => number >= 0 && number <= 1e9), 'Use numbers from 0 to 1000000000 for this problem.');

    const canFollow = (left, right) => left < right && (left & right) * 2 < (left | right);
    const longest = numbers.map(() => 1);
    const binary = numbers.map(number => number.toString(2));
    const frames = [];

    frames.push({
      note: `We have ${numbers.length} numbers. We want the longest pick, in order, that strictly increases and where every two neighbours left, right pass (left &amp; right) &times; 2 &lt; (left | right). longest[i] will hold the length of the best valid pick that <b>ends</b> at position i. Every number alone is a pick of length 1, so longest starts as all 1s.`,
      arrays: [
        { label: 'numbers', values: [...numbers] },
        { label: 'binary', values: [...binary] },
        { label: 'longest', values: [...longest] }
      ],
      vars: { 'max(longest)': 1 }
    });

    for (let i = 1; i < numbers.length; i++) {
      const cls = {};
      const good = [];
      const reasons = [];
      for (let j = 0; j < i; j++) {
        if (canFollow(numbers[j], numbers[i])) {
          cls[j] = 'ok';
          good.push(j);
        } else {
          cls[j] = 'bad';
          if (numbers[j] >= numbers[i]) reasons.push(`${numbers[j]} is not smaller`);
          else reasons.push(`${numbers[j]} &amp; ${numbers[i]} = ${numbers[j] & numbers[i]}, doubled ${(numbers[j] & numbers[i]) * 2} is not below ${numbers[j]} | ${numbers[i]} = ${numbers[j] | numbers[i]}`);
        }
      }
      cls[i] = 'cur';
      let pick = -1;
      for (const j of good) if (pick === -1 || longest[j] > longest[pick]) pick = j;
      if (pick !== -1) longest[i] = longest[pick] + 1;
      const longestCls = Object.assign({}, cls);
      if (pick !== -1) longestCls[pick] = 'ans';
      let note = `Now position ${i}, the number ${numbers[i]}. Which earlier numbers may come right before it? Green ones pass both rules; red ones fail.`;
      const bitReason = reasons.find(reason => reason.includes('doubled'));
      if (reasons.length) note += ` (For example: ${bitReason || reasons[0]}.)`;
      if (pick !== -1) note += ` The longest pick ending at a green number is longest[${pick}] = ${longest[pick]} (at ${numbers[pick]}). Adding ${numbers[i]} to it gives longest[${i}] = ${longest[pick]} + 1 = ${longest[i]}.`;
      else note += ` No earlier number works, so ${numbers[i]} can only stand alone: longest[${i}] stays 1.`;
      frames.push({
        note,
        arrays: [
          { label: 'numbers', values: [...numbers], cls, ptrs: Object.assign({ [i]: 'i' }, pick !== -1 ? { [pick]: 'j' } : {}) },
          { label: 'binary', values: [...binary], cls: Object.assign({}, cls) },
          { label: 'longest', values: [...longest], cls: longestCls }
        ],
        vars: { 'max(longest)': Math.max(...longest) }
      });
    }

    const best = Math.max(...longest);
    const end = longest.indexOf(best);
    frames.push({
      note: `Every position is done. The largest value in longest is <b>${best}</b>: the best pick ends at position ${end}, the number ${numbers[end]}. That is the answer.`,
      done: true,
      result: String(best),
      arrays: [{ label: 'longest', values: [...longest], cls: { [end]: 'ans' } }],
      vars: { 'max(longest)': best }
    });
    return frames;
  }
});

// Level 2: the code shown on the page (sol.py / Main.java), with the best[] table of bit lengths.
TRACE.register('lis-bitwise-code', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '17 16 12 2 8 17 17' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.length >= 1, 'Type at least one number.');
    T.check(numbers.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(numbers.every(number => number >= 0 && number <= 1e9), 'Use numbers from 0 to 1000000000 for this problem.');

    const bitLength = number => (number === 0 ? 0 : number.toString(2).length);
    const allBits = numbers.map(bitLength);
    const top = Math.max(...allBits);           // show best[0 .. top]; the other boxes stay 0
    const best = Array(top + 1).fill(0);
    const colLabels = T.range(top + 1).map(bits => `bits=${bits}`);
    const frames = [];
    const table = cls => ({ title: 'best[bits] = longest chain ending with this bit length', rowLabels: ['best'], colLabels, cells: [[...best]], cls: cls || {} });

    frames.push({
      note: `Same question, faster: two numbers can be neighbours in a pick exactly when their bit lengths differ, so a valid pick is one whose bit lengths go up. The bit length of a number is how many binary digits it has (12 = 1100 has 4). The code keeps one box best[bits] for every bit length: the longest pick so far ending with that bit length. All boxes start at 0. (The code has 64 boxes; only 0 to ${top} are needed for these numbers.)`,
      arrays: [
        { label: 'numbers', values: [...numbers] },
        { label: 'bits (bit length)', values: [...allBits] }
      ],
      table: table(),
      vars: { number: '-', bits: '-', chain: '-' }
    });

    numbers.forEach((number, i) => {
      const bits = allBits[i];
      const below = best.slice(0, bits);
      const biggestBelow = below.length ? Math.max(...below) : 0;
      const chain = 1 + biggestBelow;
      const old = best[bits];
      best[bits] = Math.max(best[bits], chain);
      const cls = {};
      for (let smaller = 0; smaller < bits; smaller++) cls['0,' + smaller] = 'cmp';
      cls['0,' + bits] = best[bits] > old ? 'ok' : 'cur';
      const from = bits === 0
        ? 'bits is 0, so there are no smaller bit lengths: chain = 1 + 0 = 1.'
        : `The boxes best[0] to best[${bits - 1}] (smaller bit lengths) hold at most ${biggestBelow}, so chain = 1 + ${biggestBelow} = ${chain}.`;
      const update = best[bits] > old
        ? `best[${bits}] becomes max(${old}, ${chain}) = ${best[bits]}.`
        : `best[${bits}] stays max(${old}, ${chain}) = ${best[bits]}.`;
      const done = {};
      for (let j = 0; j < i; j++) done[j] = 'dim';
      done[i] = 'cur';
      frames.push({
        note: `${number} is ${number.toString(2)} in binary, so bits = ${bits}. ${from} ${update}` + (old > 0 && bits > 0 ? ` (best[${bits}] itself is not used: an equal bit length cannot come right before this number.)` : ''),
        arrays: [
          { label: 'numbers', values: [...numbers], cls: done, ptrs: { [i]: 'i' } },
          { label: 'bits (bit length)', values: [...allBits], cls: { [i]: 'cur' } }
        ],
        table: table(cls),
        vars: { number, bits, chain }
      });
    });

    const answer = Math.max(...best);
    const at = best.indexOf(answer);
    frames.push({
      note: `Every number is done. The answer is the biggest box: max(best) = best[${at}] = <b>${answer}</b>.`,
      table: table({ ['0,' + at]: 'ans' }),
      vars: { answer },
      done: true,
      result: String(answer)
    });
    return frames;
  }
});
