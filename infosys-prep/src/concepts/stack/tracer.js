TRACE.register('stack', {
  inputs: [
    { id: 'brackets', label: 'brackets (the line to check)', value: '{[()]}' }
  ],
  run(inp, T) {
    const brackets = T.str(inp.brackets);
    T.check(brackets.length > 0, 'Type some brackets, for example {[()]}.');
    T.check(/^[()\[\]{}]+$/.test(brackets), 'Use only these characters: ( ) [ ] { }');
    T.check(brackets.length <= 16, 'Use 16 brackets or fewer so the steps stay readable.');

    const chars = brackets.split('');
    const openerFor = { ')': '(', ']': '[', '}': '{' };   // closer -> the opener it must meet
    const stack = [];      // the brackets themselves (shown)
    const positions = [];  // their positions, so we can colour matched pairs
    const cls = {};
    const frames = [];

    const snap = (i, extra) => {
      const c = Object.assign({}, cls, extra || {});
      const row = { label: 'brackets', values: [...chars], cls: c };
      if (i !== null) row.ptrs = { [i]: 'i' };
      return row;
    };

    frames.push({
      note: 'We read the brackets from left to right. An opening bracket waits on the stack. Each closing bracket must match the bracket on <b>top</b>.',
      arrays: [snap(null)],
      stack: { label: 'stack', values: [] },
      vars: { 'len(stack)': 0 }
    });

    for (let i = 0; i < chars.length; i++) {
      const bracket = chars[i];
      if ('([{'.includes(bracket)) {
        stack.push(bracket);
        positions.push(i);
        cls[i] = 'win';
        frames.push({
          note: `"${bracket}" is an opening bracket. Push it on the stack. It waits there until its partner arrives.`,
          arrays: [snap(i, { [i]: 'cur' })],
          stack: { label: 'stack', values: [...stack] },
          vars: { bracket, 'len(stack)': stack.length }
        });
        continue;
      }
      if (!stack.length) {
        cls[i] = 'bad';
        frames.push({
          note: `"${bracket}" is a closing bracket, but the stack is empty. Nothing is waiting to be closed, so the string is <b>not</b> balanced.`,
          arrays: [snap(i)],
          stack: { label: 'stack', values: [] },
          vars: { bracket, opener: openerFor[bracket], 'len(stack)': 0 },
          done: true,
          result: 'NO'
        });
        return frames;
      }
      const top = stack[stack.length - 1];
      if (top !== openerFor[bracket]) {
        cls[i] = 'bad';
        cls[positions[positions.length - 1]] = 'bad';
        frames.push({
          note: `"${bracket}" is a closing bracket, so opener = "${openerFor[bracket]}", but the top is "${top}". The brackets cross each other, so the string is <b>not</b> balanced.`,
          arrays: [snap(i)],
          stack: { label: 'stack', values: [...stack] },
          vars: { bracket, opener: openerFor[bracket], 'stack[-1]': top, 'len(stack)': stack.length },
          done: true,
          result: 'NO'
        });
        return frames;
      }
      stack.pop();
      const openPos = positions.pop();
      cls[i] = 'ok';
      cls[openPos] = 'ok';
      frames.push({
        note: `"${bracket}" is a closing bracket, so opener = "${top}", and the top is "${top}": a match. Pop it: this pair is closed (both shown in green).`,
        arrays: [snap(i)],
        stack: { label: 'stack', values: [...stack] },
        vars: { bracket, opener: openerFor[bracket], 'len(stack)': stack.length }
      });
    }

    if (stack.length) {
      positions.forEach(p => { cls[p] = 'bad'; });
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
