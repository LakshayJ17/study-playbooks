TRACE.register('stack', {
  inputs: [
    { id: 's', label: 's (brackets to check)', value: '{[()]}' }
  ],
  run(inp, T) {
    const s = T.str(inp.s);
    T.check(s.length > 0, 'Type some brackets, for example {[()]}.');
    T.check(/^[()\[\]{}]+$/.test(s), 'Use only these characters: ( ) [ ] { }');
    T.check(s.length <= 16, 'Use 16 brackets or fewer so the steps stay readable.');

    const chars = s.split('');
    const partner = { ')': '(', ']': '[', '}': '{' };
    const stack = [];      // the brackets themselves (shown)
    const where = [];      // their indexes, so we can colour matched pairs
    const cls = {};
    const frames = [];

    const snap = (i, extra) => {
      const c = Object.assign({}, cls, extra || {});
      const arr = { label: 's', values: [...chars], cls: c };
      if (i !== null) arr.ptrs = { [i]: 'i' };
      return arr;
    };

    frames.push({
      note: 'We read the brackets from left to right. An opening bracket waits on the stack. Each closing bracket must match the bracket on <b>top</b>.',
      arrays: [snap(null)],
      stack: { label: 'stack', values: [] },
      vars: { 'len(stack)': 0 }
    });

    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if ('([{'.includes(ch)) {
        stack.push(ch);
        where.push(i);
        cls[i] = 'win';
        frames.push({
          note: `ch = "${ch}" is an opening bracket. Push it on the stack. It waits there until its partner arrives.`,
          arrays: [snap(i, { [i]: 'cur' })],
          stack: { label: 'stack', values: [...stack] },
          vars: { ch, 'len(stack)': stack.length }
        });
        continue;
      }
      if (!stack.length) {
        cls[i] = 'bad';
        frames.push({
          note: `ch = "${ch}" is a closing bracket, but the stack is empty. Nothing is waiting to be closed, so the string is <b>not</b> balanced.`,
          arrays: [snap(i)],
          stack: { label: 'stack', values: [] },
          vars: { ch, need: partner[ch], 'len(stack)': 0 },
          done: true,
          result: 'NO'
        });
        return frames;
      }
      const top = stack[stack.length - 1];
      if (top !== partner[ch]) {
        cls[i] = 'bad';
        cls[where[where.length - 1]] = 'bad';
        frames.push({
          note: `ch = "${ch}", so need = "${partner[ch]}", but the top is "${top}". The brackets cross each other, so the string is <b>not</b> balanced.`,
          arrays: [snap(i)],
          stack: { label: 'stack', values: [...stack] },
          vars: { ch, need: partner[ch], 'stack[-1]': top, 'len(stack)': stack.length },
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
        note: `ch = "${ch}", so need = "${top}", and the top is "${top}": a match. Pop it: this pair is closed (both shown in green).`,
        arrays: [snap(i)],
        stack: { label: 'stack', values: [...stack] },
        vars: { ch, need: partner[ch], 'len(stack)': stack.length }
      });
    }

    if (stack.length) {
      where.forEach(k => { cls[k] = 'bad'; });
      frames.push({
        note: `We reached the end, but ${stack.length} bracket${stack.length === 1 ? ' is' : 's are'} still waiting on the stack. They were never closed, so the string is <b>not</b> balanced.`,
        arrays: [snap(null)],
        stack: { label: 'stack', values: [...stack] },
        vars: { 'len(stack)': stack.length },
        done: true,
        result: 'NO'
      });
    } else {
      frames.push({
        note: 'The input is finished and the stack is empty. Every bracket found its partner, so the string <b>is</b> balanced.',
        arrays: [snap(null)],
        stack: { label: 'stack', values: [] },
        vars: { 'len(stack)': 0 },
        done: true,
        result: 'YES'
      });
    }
    return frames;
  }
});
