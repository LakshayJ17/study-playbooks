TRACE.register('orm-jpa', {
  inputs: [
    { id: 'n', label: 'Number of orders on the page (N)', value: '5' },
    { id: 'batch', label: 'Batch size for batch fetching', value: '2' }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'Number of orders');
    const b = T.int(inp.batch, 'Batch size');
    T.check(n >= 1 && n <= 1000, 'Use between 1 and 1000 orders.');
    T.check(b >= 1 && b <= 1000, 'Use a batch size between 1 and 1000.');
    const ids = T.range(n).map(i => 101 + i);
    const frames = [];
    const app = text => ({ role: 'user', title: 'App (Hibernate)', text });
    const db = (text, cls) => ({ role: 'tool', title: 'Database', text, cls: cls || '' });
    const idsShort = list => (list.length <= 6 ? list.join(', ') : `${list.slice(0, 3).join(', ')}, ... ${list[list.length - 1]}`);

    let q = 1;
    frames.push({
      note: `The page calls <code>orderRepository.findAll()</code>. One query brings back all ${n} order${n > 1 ? 's' : ''}. Their <code>items</code> lists are lazy: empty wrappers, not loaded yet.`,
      msgs: [app('SELECT ... FROM orders'), db(`${n} row${n > 1 ? 's' : ''}: orders ${idsShort(ids)}`)],
      arrays: [{ label: 'orders in memory (items not loaded)', values: ids.slice(0, 12), cls: {} }],
      vars: { queries: q }
    });

    const show = Math.min(n, 4);
    for (let k = 0; k < show; k++) {
      q++;
      frames.push({
        note: `The loop touches <code>order${ids[k]}.getItems()</code>. The list is not loaded, so Hibernate sends a new query just for order ${ids[k]}. Query number <b>${q}</b>.`,
        msgs: [app(`SELECT ... FROM order_items WHERE order_id = ${ids[k]}`), db(`the items of order ${ids[k]}`)],
        arrays: [{ label: 'orders (cur = being loaded now)', values: ids.slice(0, 12), cls: Object.fromEntries(T.range(Math.min(12, k + 1)).map(i => [i, i === k ? 'cur' : 'ok'])) }],
        vars: { queries: q }
      });
    }
    if (n > show) {
      q = 1 + n;
      frames.push({
        note: `The same happens for the other ${n - show} order${n - show > 1 ? 's' : ''}: one query each. Total: 1 + ${n} = <b>${q}</b> queries, and the number grows with every order on the page.`,
        msgs: [app(`... ${n - show} more queries, one per order ...`), db('one small answer each')],
        arrays: [{ label: 'orders (all loaded, one query each)', values: ids.slice(0, 12), cls: Object.fromEntries(T.range(Math.min(12, n)).map(i => [i, 'ok'])) }],
        vars: { queries: q }
      });
    }
    const lazyTotal = 1 + n;
    frames.push({
      note: `Lazy loop: <b>1 + N = 1 + ${n} = ${lazyTotal}</b> queries. This is the N+1 problem. Now the same page with batch fetching (batch size ${b}).`,
      vars: { 'lazy loop': lazyTotal }
    });

    const batches = Math.ceil(n / b);
    let bq = 1;
    frames.push({
      note: 'Batch fetching starts the same way: one query for the orders.',
      msgs: [app('SELECT ... FROM orders'), db(`${n} row${n > 1 ? 's' : ''}`)],
      vars: { 'lazy loop': lazyTotal, 'batch queries': bq }
    });
    const showB = Math.min(batches, 4);
    for (let k = 0; k < showB; k++) {
      const part = ids.slice(k * b, (k + 1) * b);
      bq++;
      frames.push({
        note: `The first time an order in this group needs its items, Hibernate loads the items for up to ${b} orders at once with <code>IN</code>. Query number <b>${bq}</b>.`,
        msgs: [app(`SELECT ... FROM order_items WHERE order_id IN (${idsShort(part)})`), db(`items of ${part.length} order${part.length > 1 ? 's' : ''}`)],
        arrays: [{ label: 'orders (cur = this batch)', values: ids.slice(0, 12), cls: Object.fromEntries(T.range(Math.min(12, n)).filter(i => i < (k + 1) * b).map(i => [i, i >= k * b ? 'cur' : 'ok'])) }],
        vars: { 'lazy loop': lazyTotal, 'batch queries': bq }
      });
    }
    if (batches > showB) {
      bq = 1 + batches;
      frames.push({
        note: `${batches - showB} more batch${batches - showB > 1 ? 'es' : ''} like that. Total: 1 + ⌈${n} ÷ ${b}⌉ = 1 + ${batches} = <b>${bq}</b> queries.`,
        msgs: [app(`... ${batches - showB} more IN queries ...`), db('items for each group')],
        vars: { 'lazy loop': lazyTotal, 'batch queries': bq }
      });
    }

    frames.push({
      note: '<b>JOIN FETCH</b> (or an entity graph) asks for the orders and their items in one query. The database returns one row per item; Hibernate groups them back into orders.',
      msgs: [app('SELECT o.*, i.* FROM orders o LEFT JOIN order_items i ON i.order_id = o.id'), db(`all ${n} orders with their items, in one answer`, 'ok')],
      vars: { 'lazy loop': lazyTotal, 'batch queries': bq, 'join fetch': 1 }
    });

    frames.push({
      note: `Side by side for ${n} order${n > 1 ? 's' : ''}: the lazy loop needs <b>${lazyTotal}</b> queries, batch size ${b} needs <b>${bq}</b>, JOIN FETCH needs <b>1</b>. Each query is a network round trip, so fewer is faster.`,
      bars: {
        label: 'queries sent for one page',
        items: [
          { k: 'lazy loop (1 + N)', v: lazyTotal, cls: 'bad' },
          { k: `batch size ${b}`, v: bq, cls: 'cmp' },
          { k: 'JOIN FETCH', v: 1, cls: 'ok' }
        ]
      },
      vars: { 'lazy loop': lazyTotal, 'batch queries': bq, 'join fetch': 1 },
      done: true,
      result: `${lazyTotal} → ${bq} → 1 queries`,
      resultLabel: 'Lazy → batch → join'
    });
    return frames;
  }
});
