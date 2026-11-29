TRACE.register('spring-internals', {
  inputs: [
    { id: 'caller', label: 'Who calls place()? (controller or self)', value: 'controller' },
    { id: 'ex', label: 'What place() throws (none, runtime or checked)', value: 'checked' },
    { id: 'caught', label: 'Does place() catch it itself? (yes or no)', value: 'no' },
    { id: 'rb', label: 'rollbackFor (default or Exception)', value: 'default' }
  ],
  run(inp, T) {
    const pick = (v, allowed, what) => {
      const s = T.str(v).toLowerCase();
      T.check(allowed.includes(s), `${what}: type one of ${allowed.join(', ')}.`);
      return s;
    };
    const caller = pick(inp.caller, ['controller', 'self'], 'Who calls place()');
    const ex = pick(inp.ex, ['none', 'runtime', 'checked'], 'What place() throws');
    const caught = pick(inp.caught, ['yes', 'no'], 'Caught inside place()');
    const rb = pick(inp.rb, ['default', 'exception'], 'rollbackFor');

    const inTx = caller === 'controller';
    const exName = ex === 'runtime' ? 'IllegalStateException (unchecked)' : 'IOException (checked)';
    const msgs = [];
    const frames = [];
    const push = (role, title, text, cls) => msgs.push({ role, title, text, cls: cls || '' });
    const frame = (note, extra) => frames.push(Object.assign({ note, msgs: msgs.map(m => Object.assign({}, m)), msgsLabel: 'the call, step by step' }, extra || {}));

    push('system', 'Spring container', 'At startup, OrderService has a @Transactional method, so Spring wrapped it in a proxy. The controller was injected with the proxy, not the real object.');
    frame(`<code>OrderService.place()</code> is annotated <code>@Transactional${rb === 'exception' ? '(rollbackFor = Exception.class)' : ''}</code>. The transaction is handled entirely by the <b>proxy</b> standing in front of the real object.`);

    if (inTx) {
      push('user', 'OrderController', 'orderService.place(order)');
      push('system', 'Proxy', 'place() is @Transactional: BEGIN. A connection is taken from the pool, autocommit is switched off, and the connection is bound to this thread.', 'cur');
      frame('The call goes <b>through the proxy</b>, so the transaction interceptor runs first and begins a transaction.');
    } else {
      push('user', 'OrderController', 'orderService.placeAll(orders)');
      push('system', 'Proxy', 'placeAll() has no @Transactional: pass the call straight to the real object. No transaction.');
      push('assistant', 'OrderService (real)', 'placeAll() calls this.place(order): an ordinary Java call on the real object.', 'cur');
      frame('This is the <b>self-invocation trap</b>. <code>this.place()</code> is a call inside the real object, so it never passes the proxy, and the <code>@Transactional</code> on <code>place()</code> is simply not applied.');
    }

    push('assistant', 'OrderService (real)', 'place(): INSERT INTO orders ...');
    push('tool', 'Database', inTx ? 'Row written inside the open transaction; nobody else sees it until COMMIT.' : 'No transaction, so the connection is in autocommit mode: the row is saved immediately.', 'cur');
    frame(inTx ? 'Your method runs on the real object. Its SQL joins the transaction bound to this thread.' : 'Without a transaction every statement commits on its own, straight away.');

    let escapes = false;
    if (ex === 'none') {
      push('assistant', 'OrderService (real)', 'place() returns normally.');
      frame('No exception: the method simply returns.');
    } else if (caught === 'yes') {
      push('assistant', 'OrderService (real)', `place() throws ${exName}, catches it in its own try/catch, logs it and returns normally.`, 'cur');
      frame('The exception was caught <b>inside</b> the method. From the proxy\'s point of view the method succeeded: it never sees the exception.');
    } else {
      escapes = true;
      push('assistant', 'OrderService (real)', `place() throws ${exName} and does not catch it.`, 'bad');
      frame(`The ${ex === 'runtime' ? 'unchecked' : 'checked'} exception leaves the method${inTx ? ' and reaches the proxy' : ''}.`);
    }

    let result, note;
    if (!inTx) {
      push('system', 'Proxy', 'Nothing to do: there was no transaction.');
      push('tool', 'Database', escapes ? 'The row is still saved. The exception cannot undo an autocommitted INSERT.' : 'The row is saved.', escapes ? 'bad' : 'ok');
      result = 'no transaction';
      note = `There was never a transaction, so nothing could roll back${escapes ? ', even though the method failed' : ''}. Fix: move <code>place()</code> to another bean, make <code>placeAll()</code> transactional, or use <code>TransactionTemplate</code>.`;
    } else {
      const rollsBack = escapes && (ex === 'runtime' || rb === 'exception');
      if (!escapes) {
        push('system', 'Proxy', 'The method returned normally: COMMIT.', 'ok');
        note = ex === 'none' ? 'Normal return, so the proxy commits.' : 'The proxy saw a normal return, so it <b>commits</b>, even though something went wrong inside. Catching an exception inside a transactional method hides it from the rollback rules.';
      } else if (rollsBack) {
        push('system', 'Proxy', ex === 'runtime' ? 'An unchecked exception: ROLLBACK, then rethrow it to the controller.' : 'A checked exception, but rollbackFor = Exception.class covers it: ROLLBACK, then rethrow.', 'bad');
        note = ex === 'runtime' ? 'By default, <b>unchecked</b> exceptions (RuntimeException and Error) roll back.' : 'With <code>rollbackFor = Exception.class</code>, checked exceptions roll back too.';
      } else {
        push('system', 'Proxy', 'A checked exception, and no rollbackFor: the default rule says COMMIT. Then the exception is rethrown to the controller.', 'cur');
        note = 'The surprising case: by default a <b>checked</b> exception does <b>not</b> roll back. The order is committed and the controller still receives the IOException. Set rollbackFor = Exception and run again.';
      }
      push('tool', 'Database', rollsBack ? 'ROLLBACK: the INSERT is undone.' : 'COMMIT: the order is saved.', rollsBack ? 'bad' : 'ok');
      result = rollsBack ? 'ROLLBACK' : 'COMMIT';
    }
    frame(note, { done: true, result, resultLabel: 'Outcome' });
    return frames;
  }
});
