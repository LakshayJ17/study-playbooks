TRACE.register('sliding-window-max', {
  inputs: [
    { id: 'width', label: 'width (the window size)', value: '3' },
    { id: 'numbers', label: 'numbers', value: '4 2 12 3 8 7 1 9' }
  ],
  run(inp, T) {
    const width = T.int(inp.width, 'width');
    const numbers = T.ints(inp.numbers, 'numbers');
    const n = numbers.length;
    T.check(n <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    T.check(width >= 1 && width <= n, `width must be from 1 to ${n} (how many numbers there are).`);

    const frames = [];
    const candidates = [];
    const answers = [];

    function snap(i, note, extra) {
      const cls = {};
      if (i != null) {
        for (let pos = Math.max(0, i - width + 1); pos <= i; pos++) cls[pos] = 'win';
        cls[i] = 'cur';
      }
      Object.assign(cls, extra || {});
      return {
        note,
        arrays: [
          { label: 'numbers', values: [...numbers], cls, ptrs: i != null ? { [i]: 'i' } : {} },
          { label: 'candidates (position: value), front on the left', values: candidates.map(pos => `${pos}: ${numbers[pos]}`), idx: false, cls: candidates.length ? { 0: 'ok' } : {} },
          { label: 'answers', values: [...answers] }
        ],
        vars: i != null ? { i, 'i - width': i - width } : {}
      };
    }

    frames.push(snap(null, `A window covers ${width} neighbouring numbers and slides one step at a time; we want the biggest number in each window. <b>candidates</b> holds the positions of the numbers that could still win a window. Their numbers fall from front to back, so the front is always the biggest of the window. The teal part of numbers is the current window.`));

    for (let i = 0; i < n; i++) {
      const steps = [];
      const gone = {};
      if (candidates.length && candidates[0] <= i - width) {
        const front = candidates.shift();
        steps.push(`the front of candidates is position ${front} (it holds ${numbers[front]}). ${front} is &le; i &minus; width = ${i - width}, so it has slid out of the window: remove it from the front`);
        gone[front] = 'dim';
      }
      const popped = [];
      while (candidates.length && numbers[candidates[candidates.length - 1]] <= numbers[i]) popped.push(candidates.pop());
      if (popped.length) {
        steps.push(`${numbers[i]} is at least as big as ${popped.map(pos => `the ${numbers[pos]} at position ${pos}`).join(' and ')}. The new ${numbers[i]} also stays in the window longer, so ${popped.length === 1 ? 'that number' : 'those numbers'} can never be the biggest again: remove from the back`);
        popped.forEach(pos => { gone[pos] = 'bad'; });
      }
      if (steps.length) {
        frames.push(snap(i, `Position ${i} shows ${numbers[i]}. First clean up: ${steps.join('; then ')}.`, gone));
      }
      candidates.push(i);
      let note = steps.length ? `Now add position ${i} at the back.` : `Position ${i} shows ${numbers[i]}. Nothing to remove. Add position ${i} at the back.`;
      if (i >= width - 1) {
        answers.push(numbers[candidates[0]]);
        note += ` The window (positions ${i - width + 1} to ${i}) is full. Its biggest is at the front of candidates: position ${candidates[0]} shows <b>${numbers[candidates[0]]}</b>. Add it to answers.`;
      } else {
        note += ` The window is not full yet (it needs ${width} numbers), so nothing goes to answers.`;
      }
      const hl = i >= width - 1 ? { [candidates[0]]: 'ok' } : {};
      frames.push(snap(i, note, hl));
    }

    const result = answers.join(' ');
    frames.push(Object.assign(snap(null, `Every window has its biggest number: <b>${result}</b>. Each position went into candidates once and came out at most once.`), { done: true, result }));
    return frames;
  }
});
