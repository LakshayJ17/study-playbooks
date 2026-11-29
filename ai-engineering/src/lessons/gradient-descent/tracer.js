TRACE.register('gradient-descent', {
  inputs: [
    { id: 'x', label: 'Hours studied (x)', value: '1 2 3' },
    { id: 'y', label: 'Marks scored (y)', value: '2 4 6' },
    { id: 'w', label: 'Starting w', value: '0.5' },
    { id: 'lr', label: 'Learning rate', value: '0.05' },
    { id: 'steps', label: 'Number of steps', value: '3' }
  ],
  run(inp, T) {
    const xs = T.nums(inp.x, 'Hours');
    const ys = T.nums(inp.y, 'Marks');
    T.check(xs.length === ys.length, `There are ${xs.length} hours but ${ys.length} marks. Give one mark per student.`);
    T.check(xs.length >= 1 && xs.length <= 6, 'Use 1 to 6 students so the table stays readable.');
    let w = T.num(inp.w, 'Starting w');
    const lr = T.num(inp.lr, 'Learning rate');
    T.check(lr > 0 && lr <= 10, 'The learning rate should be bigger than 0 and at most 10. Try 0.05.');
    const steps = T.int(inp.steps, 'Number of steps');
    T.check(steps >= 1 && steps <= 15, 'Use between 1 and 15 steps.');
    const n = xs.length;
    const frames = [];
    const losses = [];
    const history = [];

    const measure = w => {
      const pred = xs.map(x => w * x);
      const err = pred.map((p, i) => p - ys[i]);
      const loss = err.reduce((a, e) => a + e * e, 0) / n;
      const grad = err.reduce((a, e, i) => a + 2 * e * xs[i], 0) / n;
      return { pred, err, loss, grad };
    };
    const lossBars = () => {
      const top = Math.max(...losses, 1e-9);
      return { label: 'loss after each step (shorter is better)', items: losses.map((L, k) => ({ k: k === 0 ? 'start' : 'step ' + k, v: T.r(L / top), show: String(T.r(L)), cls: k === losses.length - 1 ? 'cur' : '' })) };
    };

    frames.push({
      note: `The model is <b>marks = w × hours</b>, with one knob <b>w</b>. We start with a guess, w = ${T.r(w)}, and let the loss tell us which way to turn the knob.`,
      table: { title: 'the data', colLabels: ['hours', 'marks'], cells: xs.map((x, i) => [x, ys[i]]) },
      vars: { w: T.r(w), 'learning rate': lr }
    });

    for (let s = 1; s <= steps; s++) {
      const m = measure(w);
      if (s === 1) losses.push(m.loss);
      const dir = m.grad < 0 ? 'Negative, so the loss goes down if w goes <b>up</b>.' : m.grad > 0 ? 'Positive, so the loss goes down if w goes <b>down</b>.' : 'Zero: we are at the bottom.';
      frames.push({
        note: `Step ${s}: with w = ${T.r(w)} the errors are ${m.err.map(e => T.r(e)).join(', ')}. Loss = mean of the squared errors = <b>${T.r(m.loss)}</b>. Gradient = mean of 2 × error × hours = <b>${T.r(m.grad)}</b>. ${dir}`,
        table: {
          title: `step ${s}, w = ${T.r(w)}`,
          colLabels: ['hours', 'marks', 'prediction', 'error', 'error²', '2 × error × hours'],
          cells: xs.map((x, i) => [x, ys[i], T.r(m.pred[i]), T.r(m.err[i]), T.r(m.err[i] * m.err[i]), T.r(2 * m.err[i] * x)]),
          cls: Object.fromEntries(xs.flatMap((_, i) => [[i + ',3', 'cur'], [i + ',4', 'cur']]))
        },
        vars: { w: T.r(w), loss: T.r(m.loss), gradient: T.r(m.grad) }
      });
      const nw = w - lr * m.grad;
      const after = measure(nw);
      history.push([s, T.r(w), T.r(m.loss), T.r(m.grad), T.r(nw)]);
      losses.push(after.loss);
      if (!Number.isFinite(after.loss) || Math.abs(nw) > 1e6) {
        frames.push({
          note: `w jumped to ${T.r(nw)} and the loss is exploding. The learning rate ${lr} is far too big: each step jumps right over the valley and lands higher up the other side.`,
          vars: { w: T.r(nw) }, done: true, result: 'diverged', resultLabel: 'Training'
        });
        return frames;
      }
      const worse = after.loss > m.loss;
      frames.push({
        note: `Update: w ← w − learning rate × gradient = ${T.r(w)} − ${lr} × (${T.r(m.grad)}) = <b>${T.r(nw)}</b>. ` +
          (worse ? `The loss went <b>up</b> to ${T.r(after.loss)}: the step was too big and overshot the bottom.` : `The loss drops from ${T.r(m.loss)} to ${T.r(after.loss)}.`),
        bars: lossBars(),
        vars: { 'old w': T.r(w), gradient: T.r(m.grad), 'new w': T.r(nw) }
      });
      w = nw;
    }

    const last = measure(w);
    frames.push({
      note: `After ${steps} step${steps > 1 ? 's' : ''}: w = ${T.r(w)} and the loss is ${T.r(last.loss)}. Each row of the table is one turn of the knob. ` +
        (last.loss > losses[0] ? 'The loss ended higher than it started, so this learning rate is too big. Try 0.05.' : 'Try a learning rate of 0.005 (slow) or 0.25 (overshoots).'),
      table: { title: 'every step', colLabels: ['step', 'w', 'loss', 'gradient', 'new w'], cells: history, cls: { [(history.length - 1) + ',4']: 'ans' } },
      bars: lossBars(),
      done: true, result: `w = ${T.r(w)}, loss = ${T.r(last.loss)}`, resultLabel: 'After training'
    });
    return frames;
  }
});
