TRACE.register('subset-xor', {
  inputs: [
    { id: 'numbers', label: 'numbers (an even count)', value: '1 2 4 7' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.length % 2 === 0, 'This problem needs an even count of numbers.');
    T.check(numbers.length <= 8, 'Use 8 numbers or fewer so the steps stay readable.');
    T.check(numbers.every(number => number >= 1 && number <= 15), 'Use numbers from 1 to 15 so the table fits on screen.');

    const n = numbers.length;
    const budget = Math.floor(n / 2);
    let limit = 1, bits = 0;
    while (limit <= Math.max(...numbers)) { limit *= 2; bits++; }
    const impossible = n + 1;
    const show = row => row.map(count => (count >= impossible ? '–' : count));
    const colLabels = T.range(limit).map(String);
    let fewest = Array(limit).fill(impossible);
    fewest[0] = 0;
    const rows = [show(fewest)];
    const rowLabels = ['start'];
    const frames = [];

    frames.push({
      note: `The numbers are ${numbers.join(', ')}. We may pick at least 1 and at most budget = ${budget} of them, and we want the largest XOR of the picked numbers. The largest number is ${Math.max(...numbers)}, so limit = ${limit} (bits = ${bits}) and XOR values can only be 0 to ${limit - 1}. budget = ${n} // 2 = ${budget}` +
        (budget >= bits ? `. (Here budget &ge; bits, so the code would take the shortcut; the DP below gives the same answer.)` : `, which is less than bits = ${bits}, so the code runs this DP.`) +
        ` fewest[value] is the fewest numbers whose XOR is value (each column is one value; a dash means it cannot be made yet). At the start only value 0 is possible: choose nothing.`,
      table: { title: 'fewest (column = XOR value)', rowLabels: [...rowLabels], colLabels, cells: T.clone(rows), cls: { '0,0': 'ok' } },
      vars: { n, budget, limit, bits }
    });

    for (let i = 0; i < n; i++) {
      const number = numbers[i];
      const updated = T.range(limit).map(value => Math.min(fewest[value], fewest[value ^ number] + 1));
      const cls = {};
      const changed = [];
      for (let value = 0; value < limit; value++) if (updated[value] < fewest[value]) { cls[`${i + 1},${value}`] = 'cur'; changed.push(`value ${value} (made as ${value ^ number} ^ ${number})`); }
      fewest = updated;
      rows.push(show(fewest));
      rowLabels.push(`after ${number}`);
      frames.push({
        note: `Now add the number ${number}. For each value, either skip it (keep fewest[value]) or take it. If we take it, we were at value ^ ${number} just before, because XOR-ing ${number} again undoes it. So new fewest[value] = min(fewest[value], fewest[value ^ ${number}] + 1). ` +
          (changed.length ? `New or cheaper values (amber): ${changed.join(', ')}.` : 'Nothing gets cheaper.'),
        table: { title: 'fewest (column = XOR value)', rowLabels: [...rowLabels], colLabels, cells: T.clone(rows), cls },
        vars: { number, budget }
      });
    }

    let answer = 0;
    for (let value = limit - 1; value >= 1; value--) if (fewest[value] <= budget) { answer = value; break; }
    const cls = {};
    const last = rows.length - 1;
    for (let value = 1; value < limit; value++) cls[`${last},${value}`] = fewest[value] <= budget ? (value === answer ? 'ans' : 'ok') : 'bad';
    frames.push({
      note: `budget = ${budget} numbers. Values in green have fewest[value] &le; budget; red ones need too many numbers. Scan from ${limit - 1} down to 1: the first green value is answer = ${answer}.`,
      done: true,
      result: String(answer),
      table: { title: 'fewest (column = XOR value)', rowLabels: [...rowLabels], colLabels, cells: T.clone(rows), cls },
      vars: { budget, answer }
    });
    return frames;
  }
});
