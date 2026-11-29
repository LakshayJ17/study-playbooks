TRACE.register('sql-join', {
  inputs: [
    { id: 'customers', label: 'customers (id name)', type: 'textarea', rows: 4,
      value: '1 Asha\n2 Rahul\n3 Sana\n4 Vikram\n5 Meera\n6 Arjun\n7 Neha\n8 Kabir' },
    { id: 'orders', label: 'orders (order_id customer_id)', type: 'textarea', rows: 4,
      value: '101 1\n102 2\n103 1\n104 3\n105 4\n106 2\n107 5\n108 1\n109 6\n110 4' },
    { id: 'kind', label: 'Join type: INNER or LEFT', value: 'INNER' }
  ],
  run(inp, T) {
    const custLines = T.lines(inp.customers);
    T.check(custLines.length > 0, 'The customers box is empty. Type one customer per line, like "1 Asha".');
    T.check(custLines.length <= 12, 'Use 12 customers or fewer so the steps stay readable.');
    const customers = custLines.map((line, i) => {
      const parts = line.split(/\s+/);
      const id = T.int(parts[0], `Customer line ${i + 1} (the id)`);
      T.check(parts.length >= 2, `Customer line ${i + 1} needs an id and a name, like "1 Asha".`);
      return { id, name: parts.slice(1).join(' ') };
    });
    const ids = customers.map(c => c.id);
    T.check(new Set(ids).size === ids.length, 'Two customers have the same id. A primary key must be unique.');

    const orderLines = T.lines(inp.orders);
    T.check(orderLines.length > 0, 'The orders box is empty. Type one order per line, like "101 1".');
    T.check(orderLines.length <= 20, 'Use 20 orders or fewer so the steps stay readable.');
    const orders = orderLines.map((line, i) => {
      const parts = line.split(/\s+/);
      T.check(parts.length === 2, `Order line ${i + 1} needs two numbers: the order id and the customer_id, like "101 1".`);
      return { id: T.int(parts[0], `Order line ${i + 1} (the order id)`), cid: T.int(parts[1], `Order line ${i + 1} (the customer_id)`) };
    });

    const kind = T.str(inp.kind).toUpperCase().replace(/\s*JOIN$/, '');
    T.check(kind === 'INNER' || kind === 'LEFT', 'Join type should be INNER or LEFT.');

    const frames = [];
    const custArr = (cls) => ({ label: 'customers c (left table)', idx: false, values: customers.map(c => `${c.id} ${c.name}`), cls });
    const orderTable = (cls) => ({ title: 'orders o (right table)', colLabels: ['o.id', 'o.customer_id'], cells: orders.map(o => [o.id, o.cid]), cls });
    const result = [];
    const resultArr = (fresh) => ({ label: 'result rows so far', idx: false, values: result.map(r => `${r[0]} · ${r[1] === null ? 'NULL' : r[1]}`), cls: fresh });

    frames.push({
      note: `The query: <code>SELECT c.name, o.id FROM customers c ${kind} JOIN orders o ON o.customer_id = c.id</code>. There are ${customers.length} × ${orders.length} = <b>${customers.length * orders.length}</b> possible pairs of rows. The join keeps only the pairs where <code>o.customer_id</code> equals <code>c.id</code>. We take one customer at a time.`,
      arrays: [custArr({})],
      table: orderTable({}),
      vars: { 'join type': kind, 'possible pairs': customers.length * orders.length }
    });

    const custCls = {};
    customers.forEach((c, i) => {
      const matches = orders.map((o, j) => (o.cid === c.id ? j : -1)).filter(j => j >= 0);
      const tCls = {};
      orders.forEach((o, j) => {
        const cl = matches.includes(j) ? 'ok' : 'dim';
        tCls[j + ',0'] = cl; tCls[j + ',1'] = cl;
      });
      const before = result.length;
      let note;
      if (matches.length) {
        matches.forEach(j => result.push([c.name, orders[j].id]));
        const list = matches.map(j => orders[j].id).join(', ');
        note = matches.length === 1
          ? `Customer <b>${c.name}</b> (id ${c.id}): the only order with customer_id = ${c.id} is <b>${list}</b>. One match, so ${c.name} appears once.`
          : `Customer <b>${c.name}</b> (id ${c.id}): orders with customer_id = ${c.id} are <b>${list}</b>. Each match becomes one result row, so ${c.name} appears ${matches.length} times.`;
        custCls[i] = 'ok';
      } else if (kind === 'LEFT') {
        result.push([c.name, null]);
        note = `Customer <b>${c.name}</b> (id ${c.id}): no order has customer_id = ${c.id}. A LEFT JOIN keeps every row of the left table, so we add <b>${c.name} · NULL</b>.`;
        custCls[i] = 'cmp';
      } else {
        note = `Customer <b>${c.name}</b> (id ${c.id}): no order has customer_id = ${c.id}. An INNER JOIN keeps only matches, so ${c.name} is <b>dropped</b>.`;
        custCls[i] = 'bad';
      }
      const fresh = {};
      for (let k = before; k < result.length; k++) fresh[k] = result[k][1] === null ? 'cmp' : 'ok';
      const shownCls = Object.assign({}, custCls, { [i]: 'cur' });
      frames.push({
        note,
        arrays: [custArr(shownCls), resultArr(fresh)],
        table: orderTable(tCls),
        vars: { 'checking c.id': c.id, 'result rows so far': result.length }
      });
    });

    const orphans = orders.filter(o => !ids.includes(o.cid));
    const dropped = customers.filter(c => !orders.some(o => o.cid === c.id));
    let end = `Done. ${customers.length * orders.length} possible pairs, <b>${result.length}</b> rows in the result.`;
    if (dropped.length) {
      end += kind === 'INNER'
        ? ` ${dropped.map(c => c.name).join(' and ')} had no orders, so the INNER JOIN left ${dropped.length === 1 ? 'that customer' : 'them'} out. Change the join type to LEFT to keep ${dropped.length === 1 ? 'that customer' : 'them'} with NULL.`
        : ` ${dropped.map(c => c.name).join(' and ')} had no orders and still appear, with NULL in o.id. Add <code>WHERE o.id IS NULL</code> to list only those customers.`;
    }
    if (orphans.length) end += ` Order${orphans.length === 1 ? '' : 's'} ${orphans.map(o => o.id).join(', ')} point${orphans.length === 1 ? 's' : ''} to a customer that does not exist, so ${orphans.length === 1 ? 'it never matches' : 'they never match'}.`;
    const finalCls = {};
    result.forEach((r, k) => { if (r[1] === null) { finalCls[k + ',0'] = 'cmp'; finalCls[k + ',1'] = 'cmp'; } });
    frames.push({
      note: end,
      table: { title: 'the result', colLabels: ['c.name', 'o.id'], cells: result.map(r => [r[0], r[1] === null ? 'NULL' : r[1]]), cls: finalCls },
      vars: { 'join type': kind, 'possible pairs': customers.length * orders.length, 'rows kept': result.length },
      done: true, result: `${result.length} rows`, resultLabel: `${kind} JOIN result`
    });
    return frames;
  }
});
