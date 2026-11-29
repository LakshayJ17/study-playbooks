TRACE.register('vectors', {
  inputs: [
    { id: 'a', label: 'Vector a (numbers)', value: '9 1 2' },
    { id: 'b', label: 'Vector b (numbers)', value: '8 2 3' }
  ],
  run(inp, T) {
    const a = T.nums(inp.a, 'Vector a');
    const b = T.nums(inp.b, 'Vector b');
    T.check(a.length === b.length, `Vector a has ${a.length} numbers but vector b has ${b.length}. Give both the same count.`);
    T.check(a.length <= 10, 'Use 10 numbers or fewer so the steps stay readable.');
    const frames = [];
    const idx = T.range(a.length);
    const all = cls => Object.fromEntries(idx.map(i => [i, cls]));

    frames.push({
      note: `Two vectors with ${a.length} numbers each. Position 0 of <b>a</b> describes the same thing as position 0 of <b>b</b>, so we always pair numbers by position.`,
      arrays: [{ label: 'a', values: a }, { label: 'b', values: b }]
    });

    const prod = [];
    let dot = 0;
    for (let i = 0; i < a.length; i++) {
      prod.push(T.r(a[i] * b[i]));
      dot += a[i] * b[i];
      frames.push({
        note: `Position ${i}: ${a[i]} × ${b[i]} = <b>${T.r(a[i] * b[i])}</b>. Running total of the products: ${T.r(dot)}.`,
        arrays: [
          { label: 'a', values: a, cls: { [i]: 'cur' } },
          { label: 'b', values: b, cls: { [i]: 'cur' } },
          { label: 'a × b, position by position', values: prod.slice(), cls: { [i]: 'ok' } }
        ],
        vars: { 'dot so far': T.r(dot) }
      });
    }
    dot = T.r(dot);
    frames.push({
      note: `Add the products: ${prod.join(' + ')} = <b>${dot}</b>. This is the <b>dot product</b>. A big positive number means the two lists are large in the same places.`,
      arrays: [{ label: 'a × b', values: prod, cls: all('win') }],
      vars: { dot }
    });

    const la = Math.sqrt(a.reduce((s, x) => s + x * x, 0));
    const lb = Math.sqrt(b.reduce((s, x) => s + x * x, 0));
    frames.push({
      note: `Length of a: square each number, add, take the square root. √(${a.map(x => T.r(x * x)).join(' + ')}) = <b>${T.r(la)}</b>.`,
      arrays: [{ label: 'a squared', values: a.map(x => T.r(x * x)), cls: all('cur') }],
      vars: { dot, '|a|': T.r(la) }
    });
    frames.push({
      note: `Length of b the same way: √(${b.map(x => T.r(x * x)).join(' + ')}) = <b>${T.r(lb)}</b>.`,
      arrays: [{ label: 'b squared', values: b.map(x => T.r(x * x)), cls: all('cur') }],
      vars: { dot, '|a|': T.r(la), '|b|': T.r(lb) }
    });
    if (la === 0 || lb === 0) {
      frames.push({
        note: 'One vector is all zeros, so it has no direction. Cosine similarity is not defined; code usually returns 0.',
        vars: { dot, '|a|': T.r(la), '|b|': T.r(lb) }, done: true, result: 'not defined', resultLabel: 'Cosine'
      });
      return frames;
    }
    const cos = dot / (la * lb);
    const meaning = cos > 0.9 ? 'almost the same direction: very similar' : cos > 0.5 ? 'fairly similar' : cos > 0 ? 'only a little alike' : cos === 0 ? 'unrelated (at a right angle)' : 'pointing in opposite directions';
    frames.push({
      note: `Cosine = dot ÷ (|a| × |b|) = ${dot} ÷ (${T.r(la)} × ${T.r(lb)}) = <b>${T.r(cos)}</b>. That is ${meaning}.`,
      bars: { label: 'cosine on a scale from -1 to 1', max: 1, items: [{ k: 'cosine', v: T.r(Math.abs(cos)), show: String(T.r(cos)), cls: cos >= 0 ? 'ans' : 'bad' }] },
      vars: { dot, '|a|': T.r(la), '|b|': T.r(lb) },
      done: true, result: T.r(cos), resultLabel: 'Cosine'
    });
    return frames;
  }
});
