TRACE.register('partition-equal-subset', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '3 1 4 2 2' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'numbers');
    T.check(numbers.every(v => v >= 1), 'Use positive numbers only.');
    T.check(numbers.length <= 8, 'Use 8 numbers or fewer so the steps stay readable.');
    const total = numbers.reduce((sum, v) => sum + v, 0);
    T.check(total <= 40, 'Keep the total at 40 or less so the table fits on screen.');

    const frames = [];
    if (total % 2 === 1) {
      frames.push({
        note: `Can ${numbers.join(', ')} be split into two groups with the same sum? Their total is ${total}, which is odd. Two equal groups would each need ${total} / 2, which is not a whole number. So the answer is No straight away.`,
        arrays: [{ label: 'numbers', values: [...numbers] }],
        vars: { total },
        done: true,
        result: 'No'
      });
      return frames;
    }
    const half = total / 2;
    const possible = Array(half + 1).fill(false);
    possible[0] = true;
    const cols = T.range(half + 1).map(String);
    const show = () => possible.map(v => (v ? 'T' : 'F'));
    const how = {};                              // how[amount] = a small text like "3 + 1", for the notes
    how[0] = 'nothing';
    function table(cls) {
      return { title: 'possible[amount] (T = some numbers add up to amount)', rowLabels: ['possible'], colLabels: cols, cells: [show()], cls: cls || {} };
    }

    frames.push({
      note: `Can ${numbers.join(', ')} be split into two groups with the same sum? Their total is ${total}, so each group must add up to half = ${half}, and we only need to find one such group. possible[amount] says whether some of the numbers seen so far add up to exactly amount. We have seen no numbers yet, so only possible[0] = T (pick nothing, sum 0).`,
      arrays: [{ label: 'numbers', values: [...numbers] }],
      table: table({ '0,0': 'ok' }),
      vars: { total, half }
    });

    for (let i = 0; i < numbers.length; i++) {
      const number = numbers[i];
      const fresh = [];
      for (let amount = half; amount >= number; amount--) {
        if (possible[amount - number] && !possible[amount]) {
          possible[amount] = true;
          how[amount] = how[amount - number] === 'nothing' ? String(number) : how[amount - number] + ' + ' + number;
          fresh.push(amount);
        }
      }
      const cls = {};
      fresh.forEach(amount => { cls['0,' + amount] = 'ok'; cls['0,' + (amount - number)] = cls['0,' + (amount - number)] || 'cmp'; });
      const marks = {};
      for (let j = 0; j < i; j++) marks[j] = 'dim';
      marks[i] = 'cur';
      let note = `Now the number <b>${number}</b> may be used too. Walk amount from ${half} down to ${number}. Wherever possible[amount &minus; ${number}] is T, that group plus ${number} makes amount, so set possible[amount] = T. `;
      note += fresh.length
        ? `New sums (green): ${fresh.map(amount => `${amount} (= ${how[amount]})`).join(', ')}.`
        : 'No new sums appear.';
      if (number > half) note = `The number ${number} is bigger than half = ${half}, so it can never be in the group that adds up to ${half}. Nothing changes.`;
      if (possible[half] && fresh.includes(half)) note += ` possible[${half}] is now T: we have found one group.`;
      frames.push({
        note,
        arrays: [{ label: 'numbers', values: [...numbers], cls: marks, ptrs: { [i]: 'now' } }],
        table: table(cls),
        vars: { number, half, 'possible[half]': possible[half] }
      });
    }

    frames.push({
      note: possible[half]
        ? `possible[${half}] = T: ${how[half]} = ${half}. Those numbers form group A. The rest add up to ${total} &minus; ${half} = ${half}, so they form group B. Print Yes.`
        : `possible[${half}] = F: no group of the numbers adds up to ${half}. Print No.`,
      arrays: [{ label: 'numbers', values: [...numbers] }],
      table: table({ ['0,' + half]: possible[half] ? 'ans' : 'bad' }),
      vars: { 'possible[half]': possible[half] },
      done: true,
      result: possible[half] ? 'Yes' : 'No'
    });
    return frames;
  }
});
