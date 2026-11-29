TRACE.register('http-rest', {
  inputs: [
    { id: 'reqs', label: 'Requests, one per line: key amount (add lost if the reply is lost; - means no key)', type: 'textarea', rows: 5,
      value: 'k-101 500 lost\nk-101 500\nk-102 250\nk-101 900' }
  ],
  run(inp, T) {
    const lines = T.lines(inp.reqs);
    T.check(lines.length > 0, 'Type at least one request, like  k-101 500');
    T.check(lines.length <= 8, 'Use 8 requests or fewer so the steps stay readable.');
    const reqs = lines.map((line, i) => {
      const w = line.split(/\s+/);
      T.check(w.length >= 2 && w.length <= 3, `Line ${i + 1} ("${line}") should be a key and an amount, like  k-101 500  (add lost at the end if the reply is lost).`);
      T.check(/^[A-Za-z0-9_-]{1,24}$/.test(w[0]), `Line ${i + 1}: the key "${w[0]}" should be letters, digits or dashes (or - for no key).`);
      const amount = T.int(w[1], `The amount on line ${i + 1}`);
      T.check(amount > 0 && amount <= 1000000, `Line ${i + 1}: use an amount from 1 to 10,00,000 rupees.`);
      T.check(w.length === 2 || w[2].toLowerCase() === 'lost', `Line ${i + 1}: the third word can only be lost.`);
      return { key: w[0] === '-' ? null : w[0], amount, lost: w.length === 3 };
    });

    const store = new Map();          // Idempotency-Key -> { amount, status, body }
    const payments = [];
    let charged = 0;
    const frames = [];
    const storeTable = () => ({
      title: 'saved responses on the server (the idempotency store)',
      colLabels: ['key', 'request body', 'saved response'],
      cells: store.size ? [...store.entries()].map(([k, v]) => [k, `amount ${v.amount}`, `${v.status} ${v.body}`]) : [['(empty)', '', '']]
    });
    const vars = (n) => ({ 'requests sent': n, 'payments made': payments.length, 'money charged': `₹${charged}` });

    frames.push({
      note: 'A shopping app sends <b>POST /payments</b> to charge a customer. POST is not idempotent: sent twice, it would charge twice. So the app adds a header <b>Idempotency-Key</b>: one unique id per payment the user means to make. If it has to retry, it sends the <b>same</b> key again.',
      table: storeTable(), vars: vars(0)
    });

    reqs.forEach((r, i) => {
      const prev = reqs[i - 1];
      const retry = Boolean(prev && prev.lost && prev.key === r.key && prev.amount === r.amount);
      const reqText = `POST /payments\n${r.key ? 'Idempotency-Key: ' + r.key : '(no Idempotency-Key header)'}\n\n{"amount": ${r.amount}}`;
      frames.push({
        note: `Request ${i + 1}: ${retry ? 'the previous reply never arrived, so the app cannot know whether the customer was charged. It retries. ' : ''}${retry ? 'The' : 'the'} app sends ₹${r.amount} with ${r.key ? 'key <b>' + r.key + '</b>' : '<b>no key</b>'}.`,
        msgs: [{ role: 'user', title: 'App', text: reqText, cls: 'cur' }],
        table: storeTable(), vars: vars(i + 1)
      });

      let serverText, status, body, note, storeCls;
      const saved = r.key ? store.get(r.key) : null;
      if (!r.key) {
        payments.push(r.amount); charged += r.amount;
        status = 201; body = `{"paymentId": "pay_${payments.length}"}`;
        serverText = `No key, so I cannot tell a retry from a new payment. Charging ₹${r.amount}.`;
        note = `Without a key the server treats every request as new. It charges ₹${r.amount} as payment pay_${payments.length}.${retry ? ' This was a retry, so the customer has now paid twice for one purchase.' : ''}`;
        storeCls = 'bad';
      } else if (!saved) {
        payments.push(r.amount); charged += r.amount;
        status = 201; body = `{"paymentId": "pay_${payments.length}"}`;
        store.set(r.key, { amount: r.amount, status, body });
        serverText = `Key ${r.key} is new. Charging ₹${r.amount}, then saving the response under this key.`;
        note = `Key <b>${r.key}</b> has never been seen. The server charges ₹${r.amount} (payment pay_${payments.length}) and saves the response in its store, next to the key and the request body.`;
        storeCls = 'ok';
      } else if (saved.amount === r.amount) {
        status = saved.status; body = saved.body;
        serverText = `Key ${r.key} was seen before with the same body. This is a retry: no new charge, just the saved response.`;
        note = `Key <b>${r.key}</b> is already in the store with the same body. The server does <b>not</b> charge again; it sends back the response it saved the first time, so the app gets the same payment id.`;
        storeCls = 'ok';
      } else {
        status = 422; body = '{"title": "Idempotency-Key reused with a different body"}';
        serverText = `Key ${r.key} was used for ₹${saved.amount}, but this body says ₹${r.amount}. Refusing.`;
        note = `Same key, different body (₹${saved.amount} before, ₹${r.amount} now). That is a bug in the app, not a retry, so the server refuses with <b>422</b> and charges nothing. Each new payment needs a new key.`;
        storeCls = 'bad';
      }
      const reply = r.lost
        ? { role: 'system', title: 'Network', text: `${status} reply lost on the way (timeout, the phone lost signal).`, cls: 'dim' }
        : { role: 'assistant', title: 'Server → App', text: `${status} ${status === 201 ? 'Created' : 'Unprocessable Content'}\n${body}`, cls: status === 201 ? 'ok' : '' };
      frames.push({
        note: note + (r.lost ? ' Then the reply is <b>lost</b>: the charge happened, but the app never hears about it.' : ''),
        msgs: [
          { role: 'user', title: 'App', text: reqText, cls: 'dim' },
          { role: 'tool', title: 'Server checks the key', text: serverText, cls: storeCls === 'bad' ? '' : 'ok' },
          reply
        ],
        table: storeTable(), vars: vars(i + 1)
      });
    });

    const naive = reqs.reduce((s, r) => s + r.amount, 0);
    frames.push({
      note: `Done. ${reqs.length} request${reqs.length === 1 ? '' : 's'} reached the server ${payments.length < reqs.length ? 'but only' : 'and'} <b>${payments.length}</b> payment${payments.length === 1 ? ' was' : 's were'} made, for ₹${charged} in total. If every request had been treated as new, the customer would have paid ₹${naive}. ${reqs.some(r => r.key) ? 'A retry with the same key is safe; that is what <b>idempotent</b> means. Try changing the key on line 2 to <b>-</b> (no key) and run again.' : 'Without keys, every retry is another charge. Put a key back (the same one on both lines) and run again.'}`,
      table: storeTable(), vars: vars(reqs.length),
      done: true, result: `${payments.length} payment${payments.length === 1 ? '' : 's'}, ₹${charged}`, resultLabel: 'Charged'
    });
    return frames;
  }
});
