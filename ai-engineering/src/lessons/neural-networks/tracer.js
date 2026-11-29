TRACE.register('neural-networks', {
  inputs: [
    { id: 'x', label: 'Input', value: '1 1' },
    { id: 'w1', label: 'Hidden weights (a line per neuron)', type: 'textarea', value: '1 1\n1 1' },
    { id: 'b1', label: 'Hidden biases', value: '0 -1' },
    { id: 'act', label: 'Activation (relu or sigmoid)', value: 'relu' },
    { id: 'w2', label: 'Output weights', value: '1 -2' },
    { id: 'b2', label: 'Output bias', value: '0' }
  ],
  run(inp, T) {
    const x = T.nums(inp.x, 'Input');
    T.check(x.length <= 4, 'Use 4 input numbers or fewer.');
    const rows = T.lines(inp.w1);
    T.check(rows.length >= 1 && rows.length <= 4, 'Give 1 to 4 hidden neurons, one line of weights each.');
    const W = rows.map((r, j) => {
      const w = T.nums(r, `Hidden neuron ${j + 1} weights`);
      T.check(w.length === x.length, `Hidden neuron ${j + 1} has ${w.length} weights but there are ${x.length} inputs. Give one weight per input.`);
      return w;
    });
    const H = W.length;
    const b1 = T.nums(inp.b1, 'Hidden biases');
    T.check(b1.length === H, `There are ${H} hidden neurons, so give ${H} hidden biases.`);
    const act = T.str(inp.act).toLowerCase();
    T.check(act === 'relu' || act === 'sigmoid', 'The activation should be relu or sigmoid.');
    const w2 = T.nums(inp.w2, 'Output weights');
    T.check(w2.length === H, `The output neuron needs ${H} weights, one per hidden neuron.`);
    const b2 = T.num(inp.b2, 'Output bias');
    const f = act === 'relu' ? z => Math.max(0, z) : z => 1 / (1 + Math.exp(-z));
    const frames = [];
    const terms = (a, w) => a.map((v, i) => `${T.r(v)} × ${w[i] < 0 ? '(' + T.r(w[i]) + ')' : T.r(w[i])}`).join(' + ');

    frames.push({
      note: `A forward pass: the input goes through ${H} hidden neuron${H > 1 ? 's' : ''}, then one output neuron. Each row of the table is one neuron's weights; together the rows are the layer's <b>weight matrix</b>.`,
      arrays: [{ label: 'input', values: x }],
      table: { title: 'hidden layer', rowLabels: W.map((_, j) => 'h' + (j + 1)), colLabels: [...x.map((_, i) => 'weight for input ' + i), 'bias'], cells: W.map((w, j) => [...w, b1[j]]) }
    });

    const h = [];
    for (let j = 0; j < H; j++) {
      const prod = x.map((v, i) => T.r(v * W[j][i]));
      const z = x.reduce((s, v, i) => s + v * W[j][i], 0) + b1[j];
      frames.push({
        note: `Hidden neuron h${j + 1}, weighted sum: ${terms(x, W[j])} + bias ${T.r(b1[j])} = <b>${T.r(z)}</b>. ` + (j === 0 ? `This is a dot product of the input with the neuron's weights, plus the bias.` : 'Same input, different weights and bias, so this neuron notices something different.'),
        arrays: [
          { label: 'input', values: x, cls: Object.fromEntries(x.map((_, i) => [i, 'cur'])) },
          { label: `h${j + 1} weights`, values: W[j], cls: Object.fromEntries(x.map((_, i) => [i, 'cur'])) },
          { label: 'input × weight', values: prod, cls: Object.fromEntries(x.map((_, i) => [i, 'ok'])) }
        ],
        vars: { [`z${j + 1}`]: T.r(z) }
      });
      h.push(f(z));
      const why = act === 'relu'
        ? (z > 0 ? 'Positive, so ReLU lets it through unchanged.' : 'Not positive, so ReLU outputs 0: this neuron stays quiet for this input.')
        : 'Sigmoid squashes it into the range 0 to 1.';
      frames.push({
        note: `Activation: ${act === 'relu' ? 'ReLU' : 'sigmoid'}(${T.r(z)}) = <b>${T.r(h[j])}</b>. ${why}`,
        arrays: [{ label: 'hidden layer output', values: T.range(H).map(k => (k <= j ? T.r(h[k]) : '?')), cls: { [j]: 'ok' } }],
        vars: { [`z${j + 1}`]: T.r(z), [`h${j + 1}`]: T.r(h[j]) }
      });
    }

    frames.push({
      note: `The hidden layer turned the input [${x.map(v => T.r(v)).join(', ')}] into [${h.map(v => T.r(v)).join(', ')}]. These numbers are the new input for the next layer.`,
      arrays: [{ label: 'input', values: x }, { label: 'hidden layer output', values: h.map(v => T.r(v)), cls: Object.fromEntries(h.map((_, k) => [k, 'win'])) }]
    });

    const out = h.reduce((s, v, i) => s + v * w2[i], 0) + b2;
    frames.push({
      note: `Output neuron: ${terms(h, w2)} + bias ${T.r(b2)} = <b>${T.r(out)}</b>. In this small network the output has no activation, so this weighted sum is the answer.`,
      arrays: [
        { label: 'hidden layer output', values: h.map(v => T.r(v)), cls: Object.fromEntries(h.map((_, k) => [k, 'cur'])) },
        { label: 'output weights', values: w2, cls: Object.fromEntries(h.map((_, k) => [k, 'cur'])) },
        { label: 'hidden × weight', values: h.map((v, i) => T.r(v * w2[i])), cls: Object.fromEntries(h.map((_, k) => [k, 'ok'])) }
      ],
      vars: { output: T.r(out) }
    });

    frames.push({
      note: `Done: input [${x.map(v => T.r(v)).join(', ')}] gives output ${T.r(out)}. With the sample weights this network computes XOR: try the inputs 0 0, 0 1 and 1 0 as well.`,
      arrays: [{ label: 'input', values: x }, { label: 'hidden', values: h.map(v => T.r(v)) }, { label: 'output', values: [T.r(out)], cls: { 0: 'ans' } }],
      done: true, result: String(T.r(out)), resultLabel: 'Output'
    });
    return frames;
  }
});
