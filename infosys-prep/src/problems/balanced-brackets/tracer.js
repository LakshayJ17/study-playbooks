TRACE.register('balanced-brackets', {
  inputs: [
    { id: 'brackets', label: 'brackets (the string to check)', value: '{()[()]}' }
  ],
  run(inp, T) {
    const brackets = T.str(inp.brackets).replace(/\s+/g, '');
    T.check(brackets.length > 0, 'Type some brackets, for example {()[()]}.');
    T.check(/^[()\[\]{}]+$/.test(brackets), 'Use only these six characters: ( ) [ ] { }');
    T.check(brackets.length <= 16, 'Use 16 brackets or fewer so the steps stay readable.');

    const chars = brackets.split('');
    const partner = { ')': '(', ']': '[', '}': '{' };
    const stack = [];      // the open brackets that are waiting (shown)
    const where = [];      // their positions, so a matched pair can turn green together
    const cls = {};        // colours that stay: win = waiting, ok = matched, bad = the problem
    const frames = [];

    const row = (i, extra) => {
      const shown = { label: 'brackets', values: [...chars], cls: Object.assign({}, cls, extra || {}) };
      if (i !== null) shown.ptrs = { [i]: 'i' };
      return shown;
    };

    frames.push({
      note: `The string has ${chars.length} brackets. We want to know if every opener ( [ { is closed by a closer of the same kind, newest first. We read from left to right. Each opener waits on the stack (teal), a pile with the newest on <b>top</b>. Each closer must match that top: stack[-1] in Python, stack.peek() in Java.`,
      arrays: [row(null)],
      stack: { label: 'stack (waiting openers)', values: [] },
      vars: { bracket: '-', stack: 'empty' }
    });

    for (let i = 0; i < chars.length; i++) {
      const bracket = chars[i];
      if ('([{'.includes(bracket)) {
        stack.push(bracket);
        where.push(i);
        cls[i] = 'win';
        frames.push({
          note: `Position ${i} shows "${bracket}", an opener. We push it on top of the stack, because it must wait there until a "${{'(': ')', '[': ']', '{': '}'}[bracket]}" closes it.`,
          arrays: [row(i, { [i]: 'cur' })],
          stack: { label: 'stack (waiting openers)', values: [...stack] },
          vars: { bracket, stack: stack.join(' ') }
        });
        continue;
      }
      const need = partner[bracket];
      if (!stack.length) {
        cls[i] = 'bad';
        frames.push({
          note: `Position ${i} shows "${bracket}", a closer. It needs a "${need}" to close (partner["${bracket}"] = "${need}"), but the stack is empty. Nothing is open, so there is nothing to close and the answer is <b>NO</b>.`,
          arrays: [row(i)],
          stack: { label: 'stack (waiting openers)', values: [] },
          vars: { bracket, 'partner[bracket]': need, 'top of stack': 'none (empty)' },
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
          note: `Position ${i} shows "${bracket}", a closer. It needs a "${need}", but the newest open bracket (the top of the stack) is "${top}". That "${top}" must be closed first, so the pairs cross and the answer is <b>NO</b>.`,
          arrays: [row(i)],
          stack: { label: 'stack (waiting openers)', values: [...stack] },
          vars: { bracket, 'partner[bracket]': need, 'top of stack': top },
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
        note: `Position ${i} shows "${bracket}", a closer. It needs a "${need}" (partner["${bracket}"] = "${need}"), and the top of the stack is "${top}". They match, so we pop the top. The pair at positions ${j} and ${i} is finished (green).`,
        arrays: [row(i)],
        stack: { label: 'stack (waiting openers)', values: [...stack] },
        vars: { bracket, 'partner[bracket]': need, 'top of stack': top }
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
