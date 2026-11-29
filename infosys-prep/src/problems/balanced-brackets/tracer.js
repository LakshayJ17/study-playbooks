TRACE.register('balanced-brackets', {
  inputs: [
    { id: 's', label: 's (the brackets to check)', value: '{()[()]}' }
  ],
  run(inp, T) {
    const s = T.str(inp.s).replace(/\s+/g, '');
    T.check(s.length > 0, 'Type some brackets, for example {()[()]}.');
    T.check(/^[()\[\]{}]+$/.test(s), 'Use only these six characters: ( ) [ ] { }');
    T.check(s.length <= 16, 'Use 16 brackets or fewer so the steps stay readable.');

    const chars = s.split('');
    const partner = { ')': '(', ']': '[', '}': '{' };
    const stack = [];      // the open brackets that are waiting (shown)
    const where = [];      // their indexes, so a matched pair can turn green together
    const cls = {};        // colours that stay: win = waiting, ok = matched, bad = the problem
    const frames = [];

    const row = (i, extra) => {
      const a = { label: 's', values: [...chars], cls: Object.assign({}, cls, extra || {}) };
      if (i !== null) a.ptrs = { [i]: 'ch' };
      return a;
    };

    frames.push({
      note: 'We read s from left to right, one character ch at a time. An opening bracket waits on the stack (teal). A closing bracket must match the bracket on <b>top</b> of the stack, which is stack[-1] in Python and stack.peek() in Java.',
      arrays: [row(null)],
      stack: { label: 'stack (waiting openers)', values: [] },
      vars: { ch: '-', stack: 'empty' }
    });

    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if ('([{'.includes(ch)) {
        stack.push(ch);
        where.push(i);
        cls[i] = 'win';
        frames.push({
          note: `Index ${i} is "${ch}", an opening bracket. Push it on the stack. It waits there for its partner.`,
          arrays: [row(i, { [i]: 'cur' })],
          stack: { label: 'stack (waiting openers)', values: [...stack] },
          vars: { ch, stack: stack.join(' ') }
        });
        continue;
      }
      const need = partner[ch];
      if (!stack.length) {
        cls[i] = 'bad';
        frames.push({
          note: `Index ${i} is "${ch}", a closing bracket. partner["${ch}"] is "${need}", but the stack is empty. Nothing is open, so the answer is <b>NO</b>.`,
          arrays: [row(i)],
          stack: { label: 'stack (waiting openers)', values: [] },
          vars: { ch, 'partner[ch]': need, 'stack[-1]': 'none (empty)' },
          done: true,
          result: 'NO'
        });
        return frames;
      }
      const top = stack[stack.length - 1];
      if (top !== need) {
        cls[i] = 'bad';
        cls[where[where.length - 1]] = 'bad';
        frames.push({
          note: `Index ${i} is "${ch}". partner["${ch}"] is "${need}", but the top of the stack is "${top}". The pairs cross each other, so the answer is <b>NO</b>.`,
          arrays: [row(i)],
          stack: { label: 'stack (waiting openers)', values: [...stack] },
          vars: { ch, 'partner[ch]': need, 'stack[-1]': top },
          done: true,
          result: 'NO'
        });
        return frames;
      }
      stack.pop();
      const j = where.pop();
      cls[i] = 'ok';
      cls[j] = 'ok';
      frames.push({
        note: `Index ${i} is "${ch}". partner["${ch}"] is "${need}", and the top of the stack is "${top}". They match, so pop it. The pair at indexes ${j} and ${i} is closed (green).`,
        arrays: [row(i)],
        stack: { label: 'stack (waiting openers)', values: [...stack] },
        vars: { ch, 'partner[ch]': need, 'stack[-1]': top }
      });
    }

    if (stack.length) {
      where.forEach(k => { cls[k] = 'bad'; });
      frames.push({
        note: `The string is over, but ${stack.length} bracket${stack.length === 1 ? ' is' : 's are'} still waiting on the stack (red). ${stack.length === 1 ? 'It was' : 'They were'} never closed, so the answer is <b>NO</b>.`,
        arrays: [row(null)],
        stack: { label: 'stack (waiting openers)', values: [...stack] },
        vars: { stack: stack.join(' ') },
        done: true,
        result: 'NO'
      });
    } else {
      frames.push({
        note: 'The string is over and the stack is empty. Every bracket found its partner, so the answer is <b>YES</b>.',
        arrays: [row(null)],
        stack: { label: 'stack (waiting openers)', values: [] },
        vars: { stack: 'empty' },
        done: true,
        result: 'YES'
      });
    }
    return frames;
  }
});
