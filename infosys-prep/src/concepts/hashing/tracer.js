TRACE.register('hashing', {
  inputs: [
    { id: 'nums', label: 'nums (numbers to count)', value: '4 2 4 7 2 4' }
  ],
  run(inp, T) {
    const nums = T.ints(inp.nums, 'nums');
    T.check(nums.length <= 14, 'Use 14 numbers or fewer so the steps stay readable.');

    const frames = [];
    const order = [];      // each value once, in the order it first appeared
    const count = {};      // value -> how many times we have seen it so far
    const countTable = () => ({
      title: 'count (one column per value)',
      rowLabels: ['value', 'count[value]'],
      colLabels: order.map((_, col) => String(col + 1)),
      cells: [order.map(value => value), order.map(value => count[value])],
      cls: {}
    });
    const orderRow = (cls) => ({ label: 'order', values: order.length ? [...order] : ['(empty)'], cls: cls || {} });

    frames.push({
      note: 'We start with an empty map count and an empty list order. count[value] will mean "how many times we have seen this value so far". We read each number once and keep a tally.',
      arrays: [{ label: 'nums', values: [...nums] }, orderRow()],
      vars: { n: nums.length }
    });

    for (let i = 0; i < nums.length; i++) {
      const num = nums[i];
      const cls = {};
      for (let p = 0; p < i; p++) cls[p] = 'dim';
      cls[i] = 'cur';
      const isNew = !(num in count);
      if (isNew) { count[num] = 0; order.push(num); }
      count[num]++;
      const table = countTable();
      const col = order.indexOf(num);
      table.cls['0,' + col] = isNew ? 'ok' : 'cur';
      table.cls['1,' + col] = isNew ? 'ok' : 'cur';
      frames.push({
        note: isNew
          ? `Read num = ${num}. ${num} is not in count yet, so we set count[${num}] = 0, add ${num} to the end of order, and then add 1: count[${num}] = 1.`
          : `Read num = ${num}. count already has ${num}, so we go straight to it and add 1: count[${num}] = ${count[num]}. order does not change.`,
        arrays: [{ label: 'nums', values: [...nums], cls, ptrs: { [i]: 'num' } }, orderRow(isNew ? { [col]: 'ok' } : {})],
        table,
        vars: { num, ['count[' + num + ']']: count[num] }
      });
    }

    const final = countTable();
    order.forEach((_, col) => { final.cls['0,' + col] = 'ans'; final.cls['1,' + col] = 'ans'; });
    const lines = order.map(value => `${value} ${count[value]}`);
    frames.push({
      note: `Done in one pass over ${nums.length} numbers. Now the code walks order (${order.join(', ')}) and prints each value with its count: ${lines.map(line => '<b>' + line + '</b>').join(', ')}.`,
      arrays: [{ label: 'nums', values: [...nums], cls: Object.fromEntries(nums.map((_, p) => [p, 'dim'])) },
               orderRow(Object.fromEntries(order.map((_, p) => [p, 'ans'])))],
      table: final,
      vars: { 'len(order)': order.length },
      done: true,
      result: lines.join(', ')
    });
    return frames;
  }
});
