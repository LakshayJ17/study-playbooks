TRACE.register('majority-element', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '3 1 3 2 3 3 1' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(numbers.every(number => number >= 0), 'Use numbers that are 0 or more (the code prints -1 for "no majority").');

    const n = numbers.length;
    const half = Math.floor(n / 2);
    const frames = [];
    const count = new Map();          // value -> how many times seen, in first-seen order like a Python dict

    function table(mark, markCls) {
      const keys = [...count.keys()];
      if (!keys.length) return null;
      const cls = {};
      if (mark != null) cls['0,' + keys.indexOf(mark)] = markCls || 'cur';
      return { title: 'count: for each value, how many times it appeared', rowLabels: ['count'], colLabels: keys.map(String), cells: [keys.map(value => count.get(value))], cls };
    }

    frames.push({
      note: `We have n = ${n} numbers. The majority is a value that fills more than half of them: more than n // 2 = ${half} times (n // 2 is n / 2 with the fraction dropped), so at least ${half + 1} times. If no value does, we print -1. Step 1: count every value, in one walk, in the map <b>count</b>.`,
      arrays: [{ label: 'numbers', values: [...numbers] }],
      vars: { n, 'n // 2': half }
    });

    numbers.forEach((number, i) => {
      count.set(number, (count.get(number) || 0) + 1);
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      frames.push({
        note: `Position ${i} holds ${number}, so we add one to its tally: count[${number}] goes up to ${count.get(number)}.`,
        arrays: [{ label: 'numbers', values: [...numbers], cls, ptrs: { [i]: 'i' } }],
        table: table(number),
        vars: { number, 'count[number]': count.get(number) }
      });
    });

    for (const value of count.keys()) {
      const times = count.get(value);
      const hit = {};
      numbers.forEach((number, j) => { hit[j] = number === value ? (times > half ? 'ans' : 'cmp') : 'dim'; });
      if (times > half) {
        frames.push({
          note: `Step 2: check each value. count[${value}] = ${times}, and ${times} &gt; ${half}. ${value} fills more than half of the list, so print <b>${value}</b>. No other value can also be more than half.`,
          arrays: [{ label: 'numbers', values: [...numbers], cls: hit }],
          table: table(value, 'ok'),
          vars: { value, 'count[value]': times, 'n // 2': half },
          done: true,
          result: String(value)
        });
        return frames;
      }
      frames.push({
        note: `Step 2: check each value. count[${value}] = ${times}, which is not more than ${half}. ${value} is not the majority.`,
        arrays: [{ label: 'numbers', values: [...numbers], cls: hit }],
        table: table(value, 'bad'),
        vars: { value, 'count[value]': times, 'n // 2': half }
      });
    }

    frames.push({
      note: `No value appears more than ${half} times, so there is no majority element. Print -1.`,
      arrays: [{ label: 'numbers', values: [...numbers] }],
      table: table(null),
      vars: { 'n // 2': half },
      done: true,
      result: '-1'
    });
    return frames;
  }
});
