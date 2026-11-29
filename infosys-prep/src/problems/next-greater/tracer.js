TRACE.register('next-greater', {
  inputs: [
    { id: 'a', label: 'a (the numbers)', value: '4 5 2 25' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'Numbers');
    T.check(a.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');

    const n = a.length;
    const ans = Array(n).fill(-1);       // like the code: -1 until someone bigger shows up
    const stack = [];
    const frames = [];
    const answered = {};

    function snap(note, curIdx, extraCls) {
      const cls = {};
      for (const k in answered) cls[k] = 'dim';
      stack.forEach(k => { cls[k] = 'win'; });
      Object.assign(cls, extraCls || {});
      if (curIdx != null) cls[curIdx] = 'cur';
      const ansCls = {};
      for (const k in answered) ansCls[k] = 'ok';
      return {
        note,
        arrays: [
          { label: 'a', values: [...a], cls, ptrs: curIdx != null ? { [curIdx]: 'i' } : {} },
          { label: 'ans', values: [...ans], cls: ansCls }
        ],
        stack: { label: 'stack (index: value, still waiting)', values: stack.map(k => `${k}: ${a[k]}`) },
        vars: { i: curIdx == null ? '-' : curIdx }
      };
    }

    frames.push(snap('ans starts as all -1 ("no bigger number yet"). The stack of waiting indexes is empty. Teal boxes will mean "still waiting for a bigger number".', null));

    for (let i = 0; i < n; i++) {
      frames.push(snap(`i = ${i}: a[i] = ${a[i]} arrives. Check the top of the stack.`, i));
      while (stack.length && a[stack[stack.length - 1]] < a[i]) {
        const top = stack.pop();
        ans[top] = a[i];
        answered[top] = true;
        frames.push(snap(`The top of the stack is index ${top}, and a[${top}] = ${a[top]} &lt; ${a[i]}. So ${a[i]} is its next greater element: pop ${top} and set ans[${top}] = ${a[i]}.`, i));
      }
      if (stack.length) {
        const top = stack[stack.length - 1];
        stack.push(i);
        frames.push(snap(`The top of the stack is index ${top}, and a[${top}] = ${a[top]} is not smaller than ${a[i]}, so we stop popping. Push index ${i}: ${a[i]} now waits for its own bigger number.`, i));
      } else {
        stack.push(i);
        frames.push(snap(`The stack is empty. Push index ${i}: ${a[i]} now waits for its own bigger number.`, i));
      }
    }

    const left = [...stack];
    left.forEach(k => { answered[k] = true; });   // their ans is still the -1 we started with
    const final = snap(left.length
      ? (left.length === 1
        ? `We reached the end. Index ${left[0]} is still on the stack, so nobody bigger came after it. Its ans stays -1.`
        : `We reached the end. Indexes ${left.join(', ')} are still on the stack, so nobody bigger came after them. Their ans stays -1.`)
      : 'We reached the end and nobody is left waiting.', null);
    final.done = true;
    final.result = ans.join(' ');
    frames.push(final);
    return frames;
  }
});
