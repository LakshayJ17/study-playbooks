TRACE.register('hashing', {
  inputs: [
    { id: 'nums', label: 'nums (numbers to count)', value: '4 2 4 7 2 4' }
  ],
  run(inp, T) {
    const a = T.ints(inp.nums, 'nums');
    T.check(a.length <= 14, 'Use 14 numbers or fewer so the steps stay readable.');

    const frames = [];
    const order = [];      // values in the order they first appeared
    const count = {};      // value -> how many times we have seen it
    const countTable = () => ({
      title: 'count (one column per key)',
      rowLabels: ['key x', 'count[x]'],
      colLabels: order.map((_, i) => String(i + 1)),
      cells: [order.map(k => k), order.map(k => count[k])],
      cls: {}
    });
    const orderRow = (cls) => ({ label: 'order', values: order.length ? [...order] : ['(empty)'], cls: cls || {} });

    frames.push({
      note: 'We start with an empty map count and an empty list order. We will read each number once and keep a tally.',
      arrays: [{ label: 'nums', values: [...a] }, orderRow()],
      vars: { n: a.length }
    });

    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      const cls = {};
      for (let k = 0; k < i; k++) cls[k] = 'dim';
      cls[i] = 'cur';
      const isNew = !(x in count);
      if (isNew) { count[x] = 0; order.push(x); }
      count[x]++;
      const tab = countTable();
      const col = order.indexOf(x);
      tab.cls['0,' + col] = isNew ? 'ok' : 'cur';
      tab.cls['1,' + col] = isNew ? 'ok' : 'cur';
      frames.push({
        note: isNew
          ? `Read x = ${x}. ${x} is not in count yet, so we set count[${x}] = 0, add ${x} to the end of order, and then add 1: count[${x}] = 1.`
          : `Read x = ${x}. count already has ${x}, so we go straight to it and add 1: count[${x}] = ${count[x]}. order does not change.`,
        arrays: [{ label: 'nums', values: [...a], cls, ptrs: { [i]: 'x' } }, orderRow(isNew ? { [col]: 'ok' } : {})],
        table: tab,
        vars: { x, ['count[' + x + ']']: count[x] }
      });
    }

    const final = countTable();
    order.forEach((_, c) => { final.cls['0,' + c] = 'ans'; final.cls['1,' + c] = 'ans'; });
    const lines = order.map(k => `${k} ${count[k]}`);
    frames.push({
      note: `Done in one pass over ${a.length} numbers. Now the code walks order (${order.join(', ')}) and prints each x with count[x]: ${lines.map(l => '<b>' + l + '</b>').join(', ')}.`,
      arrays: [{ label: 'nums', values: [...a], cls: Object.fromEntries(a.map((_, k) => [k, 'dim'])) },
               orderRow(Object.fromEntries(order.map((_, k) => [k, 'ans'])))],
      table: final,
      vars: { 'len(order)': order.length },
      done: true,
      result: lines.join(', ')
    });
    return frames;
  }
});
