TRACE.register('repeat-counts', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '1 2 2 3 3 3' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'Numbers');
    T.check(numbers.length <= 14, 'Use 14 numbers or fewer so the steps stay readable.');

    const frames = [];
    const count = new Map();

    function table(hlValue, kindCls) {
      const values = [...count.keys()];
      const cls = {};
      if (kindCls) values.forEach((value, col) => { cls['0,' + col] = count.get(value) > 1 ? 'win' : 'ok'; });
      if (hlValue != null) cls['0,' + values.indexOf(hlValue)] = 'cur';
      return { title: 'count: value → how many times it appears', rowLabels: ['times'], colLabels: values.map(String), cells: [values.map(value => count.get(value))], cls };
    }

    frames.push({
      note: `There are ${numbers.length} numbers. We want two counts: how many different values appear more than once, and how many appear exactly once. Loop 1 builds a tally for every value in the map <b>count</b> (value → how many times it appears): each number adds 1 to its own value's tally. The map starts empty.`,
      arrays: [{ label: 'numbers', values: [...numbers] }],
      vars: { repeated: 0, once: 0 }
    });

    numbers.forEach((number, i) => {
      count.set(number, (count.get(number) || 0) + 1);
      const cls = {};
      for (let pos = 0; pos < i; pos++) cls[pos] = 'dim';
      cls[i] = 'cur';
      frames.push({
        note: count.get(number) === 1
          ? `Position ${i} shows ${number}. This value is not in the map yet, so count.get(${number}, 0) gives 0, and count[${number}] becomes 0 + 1 = 1.`
          : `Position ${i} shows ${number}. This value is already in the map, so its tally goes up by 1: count[${number}] = ${count.get(number)}.`,
        arrays: [{ label: 'numbers', values: [...numbers], cls, ptrs: { [i]: 'i' } }],
        table: table(number, false),
        vars: { number, 'count[number]': count.get(number) }
      });
    });

    let repeated = 0, once = 0;
    for (const [value, times] of count) {
      if (times > 1) repeated++; else once++;
      frames.push({
        note: times > 1
          ? `Loop 2 reads the map, one entry per different value. The value ${value} appears ${times} times, more than once, so it is a repeating value: repeated = ${repeated}.`
          : `Loop 2 reads the map, one entry per different value. The value ${value} appears exactly once: once = ${once}.`,
        arrays: [{ label: 'numbers', values: [...numbers] }],
        table: table(value, true),
        vars: { times, repeated, once }
      });
    }

    frames.push({
      note: `Done. ${repeated} different value${repeated === 1 ? ' repeats' : 's repeat'} and ${once} value${once === 1 ? ' appears' : 's appear'} exactly once. Print "${repeated} ${once}".`,
      table: table(null, true),
      vars: { repeated, once },
      done: true,
      result: `${repeated} ${once}`
    });
    return frames;
  }
});
