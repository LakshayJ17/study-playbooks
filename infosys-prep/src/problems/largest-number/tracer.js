TRACE.register('largest-number', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '3 30 34 5 9' }
  ],
  run(inp, T) {
    const values = T.ints(inp.numbers, 'numbers');
    T.check(values.length >= 1, 'Type at least one number.');
    T.check(values.length <= 7, 'Use 7 numbers or fewer so the steps stay readable.');
    T.check(values.every(value => value >= 0), 'Use non-negative numbers for this problem.');

    const numbers = values.map(String);   // the code keeps them as strings
    const frames = [];
    frames.push({
      note: `We have ${numbers.length} number${numbers.length === 1 ? '' : 's'}: ${numbers.join(', ')}. We want to glue them, in the best order, into the largest number. numbers holds every number as text. We sort with one rule: <b>first</b> goes before <b>second</b> when first + second (glued) is bigger than second + first. Insertion sort lets us see each comparison of two neighbours.`,
      arrays: [{ label: 'numbers', values: [...numbers] }],
      vars: { n: numbers.length }
    });

    for (let i = 1; i < numbers.length; i++) {
      let j = i;
      while (j > 0) {
        const first = numbers[j - 1], second = numbers[j];
        const firstThenSecond = first + second, secondThenFirst = second + first;
        const swap = secondThenFirst > firstThenSecond;
        const cls = { [j - 1]: 'cmp', [j]: 'cur' };
        for (let rest = i + 1; rest < numbers.length; rest++) cls[rest] = 'dim';
        frames.push({
          note: swap
            ? `Compare two neighbours: first = "${first}" on the left, second = "${second}" on the right. Glued as they stand: "${firstThenSecond}". Glued the other way: "${secondThenFirst}", which is bigger. So second should come first: swap them.`
            : `Compare two neighbours: first = "${first}" on the left, second = "${second}" on the right. Glued as they stand: "${firstThenSecond}". Glued the other way: "${secondThenFirst}", which is not bigger. So first stays in front, and second has found its place.`,
          arrays: [{ label: 'numbers', values: [...numbers], cls, ptrs: { [j - 1]: '1st', [j]: '2nd' } }],
          vars: { first, second, 'first + second': firstThenSecond, 'second + first': secondThenFirst }
        });
        if (!swap) break;
        [numbers[j - 1], numbers[j]] = [numbers[j], numbers[j - 1]];
        j--;
      }
    }

    let result = numbers.join('');
    if (result[0] === '0') result = '0';
    const all = {};
    numbers.forEach((_, position) => { all[position] = 'ans'; });
    frames.push({
      note: `The list is sorted: every pair of neighbours is in the order that glues bigger. We glue them in this order: result = "${numbers.join('')}".${numbers.join('')[0] === '0' ? ' It starts with 0, so every number was 0 and we print just 0.' : ' It does not start with 0, so we print it.'}`,
      done: true,
      result,
      arrays: [{ label: 'numbers', values: [...numbers], cls: all }],
      vars: { result }
    });
    return frames;
  }
});
