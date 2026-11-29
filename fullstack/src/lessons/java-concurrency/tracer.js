TRACE.register('java-concurrency', {
  inputs: [
    { id: 'schedule', label: 'Which thread takes the next step (1 or 2)', value: '1 2 1 2 1 2 1 1 1 2 2 2' },
    { id: 'n', label: 'count++ calls per thread (1 to 3)', value: '2' },
    { id: 'mode', label: 'plain or lock (lock = synchronized)', value: 'plain' }
  ],
  run(inp, T) {
    const sched = T.words(inp.schedule);
    T.check(sched.length >= 1, 'Type a schedule such as 1 2 1 2 1 2.');
    T.check(sched.every(s => s === '1' || s === '2'), 'The schedule may only contain 1 and 2, separated by spaces.');
    T.check(sched.length <= 30, 'Use 30 steps or fewer.');
    const n = T.int(inp.n, 'The number of increments');
    T.check(n >= 1 && n <= 3, 'Use 1, 2 or 3 increments per thread.');
    const mode = T.str(inp.mode).toLowerCase();
    T.check(mode === 'plain' || mode === 'lock', 'Type plain or lock.');
    const locked = mode === 'lock';

    let memory = 0, lockHolder = 0, lost = 0;
    const th = [null, { phase: 0, local: '-', read: 0, done: 0 }, { phase: 0, local: '-', read: 0, done: 0 }];
    const rows = [], rowCls = {};
    const frames = [];
    const vars = () => {
      const v = { 'count (shared memory)': memory, 'T1 local copy': th[1].local, 'T2 local copy': th[2].local };
      if (locked) v.lock = lockHolder ? 'held by T' + lockHolder : 'free';
      return v;
    };
    const table = () => ({ title: 'each row is one step', colLabels: ['step', 'Thread 1', 'Thread 2', 'count'], cells: rows.map(r => r.slice()), cls: Object.assign({}, rowCls) });

    frames.push({
      note: `<code>count++</code> looks like one action, but the CPU does <b>three</b> steps: <b>read</b> count into the thread's own copy, <b>add</b> 1, <b>write</b> it back. Two threads each do it ${n} time${n > 1 ? 's' : ''}, so the right answer is ${2 * n}. ${locked ? 'In <b>lock</b> mode each count++ runs inside <code>synchronized</code>: a thread must hold the lock from its read to its write.' : 'In <b>plain</b> mode nothing stops the threads from interleaving.'}`,
      vars: vars()
    });

    const step = (t) => {
      const me = th[t], other = 3 - t;
      const row = [rows.length + 1, '', '', ''];
      const r = rows.length;
      let note, cls = 'cur';
      if (me.phase === 0) {
        if (locked && lockHolder === other) {
          row[t] = 'waits';
          cls = 'dim';
          note = `Thread ${t} wants to start count++ but Thread ${other} holds the lock, so Thread ${t} is <b>blocked</b> and waits. Nothing changes.`;
        } else {
          if (locked) lockHolder = t;
          me.read = memory; me.local = memory; me.phase = 1;
          row[t] = (locked ? 'lock, ' : '') + 'read ' + memory;
          note = `Thread ${t} ${locked ? 'takes the lock and ' : ''}<b>reads</b> count = ${memory} into its own copy.`;
        }
      } else if (me.phase === 1) {
        me.local = me.local + 1; me.phase = 2;
        row[t] = 'add: ' + me.local;
        note = `Thread ${t} <b>adds</b> 1 to its own copy: ${me.local - 1} + 1 = ${me.local}. Shared memory still says ${memory}.`;
      } else {
        const stale = memory !== me.read;
        memory = me.local; me.phase = 0; me.done++;
        row[t] = 'write ' + memory + (locked ? ', unlock' : '');
        if (locked) lockHolder = 0;
        if (stale) {
          lost++;
          cls = 'bad';
          note = `Thread ${t} <b>writes</b> ${memory}. But it read ${me.read} earlier, and Thread ${other} has written since then. Thread ${other}'s increment is <b>overwritten</b>: a lost update.`;
        } else {
          note = `Thread ${t} <b>writes</b> ${memory} back to shared memory${locked ? ' and releases the lock' : ''}. That count++ is complete (${me.done} of ${n} for Thread ${t}).`;
        }
        me.local = '-';
      }
      row[3] = memory;
      rows.push(row);
      rowCls[r + ',' + t] = cls;
      if (cls === 'bad') rowCls[r + ',3'] = 'bad';
      frames.push({ note, table: table(), vars: vars() });
    };

    for (const s of sched) {
      const t = Number(s);
      if (th[t].done < n) step(t);
    }
    let guard = 0;
    if (th[1].done < n || th[2].done < n) {
      frames[frames.length - 1].note += ' <br>The schedule has run out, so the remaining steps run in order until both threads finish.';
    }
    while ((th[1].done < n || th[2].done < n) && guard++ < 40) {
      let t;
      if (locked && lockHolder) t = lockHolder;
      else t = th[1].done < n ? 1 : 2;
      step(t);
    }

    const expected = 2 * n;
    frames.push({
      note: memory === expected
        ? `Both threads are done. count = <b>${memory}</b>, which is correct.${locked ? ' The lock made each read-add-write happen as one unit, so no update could be lost.' : ' This schedule happened not to interleave badly. Try 1 2 1 2 1 2 to see it go wrong.'}`
        : `Both threads are done. count = <b>${memory}</b> but ${expected} increments ran: ${expected - memory} update${expected - memory > 1 ? 's were' : ' was'} lost. Change the mode to <code>lock</code> and run the same schedule.`,
      table: table(),
      vars: vars(),
      done: true,
      result: `${memory} (expected ${expected})`,
      resultLabel: 'Final count'
    });
    return frames;
  }
});
