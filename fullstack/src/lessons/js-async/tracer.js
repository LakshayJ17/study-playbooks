TRACE.register('event-loop', {
  inputs: [
    {
      id: 'code', type: 'textarea', rows: 6,
      label: 'The program, one line each: log, timeout, then or microtask, and a short label. Add ": then F" to schedule more inside a callback.',
      value: 'log A\ntimeout B\nthen C\nmicrotask D\nlog E'
    }
  ],
  run(inp, T) {
    const lines = T.lines(inp.code);
    T.check(lines.length > 0, 'The program is empty. Type one command per line, for example "log A" or "timeout B".');
    T.check(lines.length <= 10, 'Use 10 lines or fewer so the steps stay readable.');

    // "timeout B: then F" means: setTimeout(() => { console.log('B'); Promise.resolve().then(() => console.log('F')); }, 0)
    function parse(text, lineNo, depth) {
      const m = /^(log|timeout|then|microtask)\s+([A-Za-z0-9_]{1,12})\s*(?::\s*(.+))?$/i.exec(text.trim());
      T.check(m, `Line ${lineNo} ("${text}") is not understood. Start with log, timeout, then or microtask, followed by a short label of letters or digits, for example "timeout B".`);
      const cmd = { kind: m[1].toLowerCase(), label: m[2], inner: null };
      if (m[3]) {
        T.check(depth < 2, `Line ${lineNo}: nest at most two levels with ":".`);
        cmd.inner = parse(m[3], lineNo, depth + 1);
      }
      return cmd;
    }
    const program = lines.map((l, i) => parse(l, i + 1, 0));

    const JS = {
      log: c => `console.log('${c.label}')`,
      timeout: c => `setTimeout(() =&gt; console.log('${c.label}')${c.inner ? ' …' : ''}, 0)`,
      then: c => `Promise.resolve().then(() =&gt; console.log('${c.label}')${c.inner ? ' …' : ''})`,
      microtask: c => `queueMicrotask(() =&gt; console.log('${c.label}')${c.inner ? ' …' : ''})`
    };
    const API = { log: 'console.log', timeout: 'setTimeout', then: 'Promise.then', microtask: 'queueMicrotask' };
    const micro = [];      // { name, cmd }
    const tasks = [];      // { name, cmd }
    const out = [];
    const frames = [];
    let phase = 'not started';

    // the call stack is drawn as the first row: bottom on the left, top (running now) on the right
    const rows = (stack, fresh) => [
      { label: 'Call stack (bottom on the left, running now on the right)', values: stack, idx: false, cls: stack.length ? { [stack.length - 1]: 'win' } : {} },
      { label: 'Microtask queue (promise callbacks), front on the left', values: micro.map(x => x.name), idx: false, cls: fresh === 'micro' ? { [micro.length - 1]: 'cur' } : {} },
      { label: 'Task queue (timers), front on the left', values: tasks.map(x => x.name), idx: false, cls: fresh === 'task' ? { [tasks.length - 1]: 'cur' } : {} },
      { label: 'Console output, in order', values: out.slice(), cls: fresh === 'out' ? { [out.length - 1]: 'ok' } : {} }
    ];
    const push = (note, stack, fresh) => frames.push({ note, arrays: rows(stack, fresh), vars: { phase } });

    // run one command; base is the stack underneath (the script or a callback)
    function exec(cmd, base, where) {
      const stack = base.concat(API[cmd.kind]);
      if (cmd.kind === 'log') {
        out.push(cmd.label);
        push(`${where}<code>${JS.log(cmd)}</code> runs straight away and prints <b>${cmd.label}</b>.`, stack, 'out');
        if (cmd.inner) exec(cmd.inner, base, 'Next, ');
        return;
      }
      if (cmd.kind === 'timeout') {
        tasks.push({ name: 'timer ' + cmd.label, cmd });
        push(`${where}<code>${JS.timeout(cmd)}</code>. setTimeout hands the callback to a timer that runs outside your code. After 0 ms it joins the back of the <b>task queue</b>. It must wait until the stack is empty and every microtask is done.`, stack, 'task');
        return;
      }
      micro.push({ name: (cmd.kind === 'then' ? 'then ' : 'micro ') + cmd.label, cmd });
      const how = cmd.kind === 'then'
        ? 'The promise is already resolved, so its <code>.then</code> callback joins the back of the <b>microtask queue</b> at once.'
        : '<code>queueMicrotask</code> puts the callback at the back of the <b>microtask queue</b>.';
      push(`${where}<code>${JS[cmd.kind](cmd)}</code>. ${how} It runs after the current code finishes, before any timer.`, stack, 'micro');
    }

    push('Nothing has run yet. JavaScript has <b>one call stack</b>, so it does one thing at a time. Two waiting lines sit beside it: the <b>microtask queue</b> (promise callbacks) and the <b>task queue</b> (timers). Press Next.', [], null);

    phase = 'running the script';
    program.forEach((cmd, i) => exec(cmd, ['main script'], `Line ${i + 1}: `));

    phase = 'microtasks';
    push(`The script has finished and the call stack is empty. Rule: <b>before</b> taking any task, the event loop runs <b>every</b> microtask. ${micro.length ? `There ${micro.length === 1 ? 'is 1' : `are ${micro.length}`} waiting.` : 'There are none, so it can go straight to the task queue.'}`, [], null);

    let guard = 0;
    while ((micro.length || tasks.length) && guard++ < 60) {
      while (micro.length) {
        const job = micro.shift();
        const name = job.name + ' callback';
        out.push(job.cmd.label);
        push(`Take <b>${job.name}</b> from the front of the microtask queue and run it. It prints <b>${job.cmd.label}</b>.${micro.length ? '' : ' Any microtask added now would also run before the timers.'}`, [name, 'console.log'], 'out');
        if (job.cmd.inner) exec(job.cmd.inner, [name], `Inside that callback: `);
      }
      if (!tasks.length) break;
      phase = 'one task';
      const job = tasks.shift();
      const name = job.name + ' callback';
      out.push(job.cmd.label);
      push(`The microtask queue is empty, so the event loop takes <b>one</b> task: <b>${job.name}</b>. It prints <b>${job.cmd.label}</b>. A 0 ms timer means "as soon as possible after this", not "now".`, [name, 'console.log'], 'out');
      if (job.cmd.inner) exec(job.cmd.inner, [name], 'Inside that callback: ');
      phase = 'microtasks';
      if (micro.length) push(`That task is done. Before the next task, the loop again empties the microtask queue: ${micro.length} waiting.`, [], null);
    }

    T.check(frames.length <= 60, 'This program makes too many steps to show. Use fewer lines or less nesting.');
    phase = 'done';
    frames.push({
      note: `Both queues are empty, so the program is finished. Printed order: <b>${out.join(' ')}</b>. Synchronous lines first, then microtasks, then timers.`,
      arrays: rows([], null), vars: { phase },
      done: true, result: out.join(' '), resultLabel: 'Printed order'
    });
    return frames;
  }
});
