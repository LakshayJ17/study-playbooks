TRACE.register('sliding-window-max', {
  inputs: [
    { id: 'k', label: 'k (window size)', value: '3' },
    { id: 'a', label: 'a (the numbers)', value: '4 2 12 3 8 7 1 9' }
  ],
  run(inp, T) {
    const k = T.int(inp.k, 'k');
    const a = T.ints(inp.a, 'a');
    const n = a.length;
    T.check(n <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(k >= 1 && k <= n, `k must be from 1 to ${n} (the number of numbers).`);

    const frames = [];
    const dq = [];
    const out = [];

    function snap(i, note, extra) {
      const cls = {};
      if (i != null) {
        for (let j = Math.max(0, i - k + 1); j <= i; j++) cls[j] = 'win';
        cls[i] = 'cur';
      }
      Object.assign(cls, extra || {});
      return {
        note,
        arrays: [
          { label: 'a', values: [...a], cls, ptrs: i != null ? { [i]: 'i' } : {} },
          { label: 'dq (index: value), front on the left', values: dq.map(j => `${j}: ${a[j]}`), idx: false, cls: dq.length ? { 0: 'ok' } : {} },
          { label: 'out', values: [...out] }
        ],
        vars: i != null ? { i, 'i - k': i - k } : {}
      };
    }

    frames.push(snap(null, `k = ${k}. dq will hold indexes whose values fall from front to back, so the front is always the biggest of the window. The teal part of a is the current window.`));

    for (let i = 0; i < n; i++) {
      const steps = [];
      const gone = {};
      if (dq.length && dq[0] <= i - k) {
        const f = dq.shift();
        steps.push(`the front index ${f} is &le; i &minus; k = ${i - k}, so it has slid out of the window: pop it from the front`);
        gone[f] = 'dim';
      }
      const popped = [];
      while (dq.length && a[dq[dq.length - 1]] <= a[i]) popped.push(dq.pop());
      if (popped.length) {
        steps.push(`a[${i}] = ${a[i]} is at least as big as ${popped.map(j => `a[${j}] = ${a[j]}`).join(' and ')}, so ${popped.length === 1 ? 'that one' : 'those'} can never be a maximum again: pop from the back`);
        popped.forEach(j => { gone[j] = 'bad'; });
      }
      if (steps.length) {
        frames.push(snap(i, `i = ${i}, a[i] = ${a[i]}. First clean up: ${steps.join('; then ')}.`, gone));
      }
      dq.push(i);
      let note = steps.length ? `Now add index ${i} at the back.` : `i = ${i}, a[i] = ${a[i]}. Nothing to remove. Add index ${i} at the back.`;
      if (i >= k - 1) {
        out.push(a[dq[0]]);
        note += ` The window a[${i - k + 1}..${i}] is full, and its maximum is at the front of dq: a[${dq[0]}] = <b>${a[dq[0]]}</b>. Add it to out.`;
      } else {
        note += ` The window is not full yet (it needs ${k} numbers), so nothing goes to out.`;
      }
      const hl = i >= k - 1 ? { [dq[0]]: 'ok' } : {};
      if (i >= k - 1 && dq[0] === i) hl[i] = 'ok';
      frames.push(snap(i, note, hl));
    }

    const result = out.join(' ');
    frames.push(Object.assign(snap(null, `Every window has its maximum: <b>${result}</b>. Each index went into dq once and came out at most once.`), { done: true, result }));
    return frames;
  }
});
