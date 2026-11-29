TRACE.register('attention', {
  inputs: [
    { id: 'tokens', label: 'Tokens', value: 'the river bank' },
    { id: 'keys', label: 'Key vector of each token (one line each)', type: 'textarea', value: '0 1\n2 1\n1 1' },
    { id: 'values', label: 'Value vector of each token (one line each)', type: 'textarea', value: '0 0\n1 0\n1 1' },
    { id: 'query', label: 'Query vector', value: '2 1' },
    { id: 'pos', label: 'The query belongs to token number (1 = first)', value: '3' }
  ],
  run(inp, T) {
    const toks = T.words(inp.tokens);
    T.check(toks.length >= 2 && toks.length <= 6, 'Give between 2 and 6 tokens.');
    const kl = T.lines(inp.keys), vl = T.lines(inp.values);
    T.check(kl.length === toks.length, `There are ${toks.length} tokens but ${kl.length} key lines. Give one key per token.`);
    T.check(vl.length === toks.length, `There are ${toks.length} tokens but ${vl.length} value lines. Give one value per token.`);
    const q = T.nums(inp.query, 'Query vector');
    const d = q.length;
    T.check(d <= 4, 'Use vectors of 4 numbers or fewer.');
    const K = kl.map((l, i) => T.nums(l, `Key of ${toks[i]}`));
    const V = vl.map((l, i) => T.nums(l, `Value of ${toks[i]}`));
    K.forEach((k, i) => T.check(k.length === d, `The key of "${toks[i]}" has ${k.length} numbers but the query has ${d}. They must match.`));
    T.check(V.every(v => v.length === V[0].length), 'All value vectors need the same number of numbers.');
    T.check(V[0].length <= 4, 'Use value vectors of 4 numbers or fewer.');
    const pos = T.int(inp.pos, 'Token number');
    T.check(pos >= 1 && pos <= toks.length, `Token number should be between 1 and ${toks.length}.`);
    const me = toks[pos - 1];
    const seen = toks.map((_, j) => j < pos);
    const frames = [];

    frames.push({
      note: `We update <b>${me}</b>. Its <b>query</b> [${q.join(', ')}] says what it is looking for. Every token offers a <b>key</b> to be matched against and a <b>value</b> to hand over.` +
        (pos < toks.length ? ` Because of the <b>causal mask</b>, ${me} may only look at itself and earlier tokens.` : ''),
      arrays: [{ label: 'tokens', values: toks, cls: Object.fromEntries(toks.map((t, j) => [j, j === pos - 1 ? 'cur' : (seen[j] ? '' : 'dim')])) }],
      vars: { query: q, d }
    });

    const scores = [];
    toks.forEach((t, j) => {
      if (!seen[j]) {
        scores.push('hidden');
        frames.push({
          note: `<b>${t}</b> comes after ${me}. When a model writes text, later tokens do not exist yet, so this score is masked (set to minus infinity). Its weight will be 0.`,
          arrays: [{ label: 'scores', values: scores.slice(), cls: { [j]: 'dim' } }]
        });
        return;
      }
      const s = q.reduce((acc, x, i) => acc + x * K[j][i], 0);
      scores.push(T.r(s));
      frames.push({
        note: `Score for <b>${t}</b> = query · key = ${q.map((x, i) => `${x}×${K[j][i]}`).join(' + ')} = <b>${T.r(s)}</b>. A bigger score means this key matches what ${me} is looking for.`,
        arrays: [
          { label: 'key of ' + t, values: K[j], cls: Object.fromEntries(K[j].map((_, i) => [i, 'cur'])) },
          { label: 'scores', values: scores.slice(), cls: { [j]: 'ok' } }
        ],
        vars: { query: q }
      });
    });

    const idx = toks.map((_, j) => j).filter(j => seen[j]);
    const raw = idx.map(j => q.reduce((acc, x, i) => acc + x * K[j][i], 0));
    const root = Math.sqrt(d);
    const scaled = raw.map(s => s / root);
    frames.push({
      note: `Divide every score by √d = √${d} ≈ ${T.r(root)}. With long vectors, dot products get large, and softmax would then put almost all the weight on one token. Scaling keeps the numbers in a gentle range.`,
      arrays: [{ label: 'scaled scores', values: scaled.map(x => T.r(x)), idx: false }],
      vars: { '√d': T.r(root) }
    });

    const top = Math.max(...scaled);
    const ex = scaled.map(x => Math.exp(x));
    const sum = ex.reduce((a, b) => a + b, 0);
    frames.push({
      note: `Softmax, part 1: raise e to each scaled score. Every result is positive. Sum = <b>${T.r(sum)}</b>.`,
      arrays: [{ label: 'e^scaled', values: ex.map(x => T.r(x)), idx: false }],
      vars: { sum: T.r(sum), 'largest scaled score': T.r(top) }
    });
    const w = ex.map(x => x / sum);
    const wAll = toks.map((_, j) => (seen[j] ? w[idx.indexOf(j)] : 0));
    const best = wAll.indexOf(Math.max(...wAll));
    frames.push({
      note: `Softmax, part 2: divide each by the sum. These are the <b>attention weights</b>; they add up to 1. ${me} pays most attention to <b>${toks[best]}</b>.`,
      bars: { label: `how much ${me} attends to each token`, max: 1, items: toks.map((t, j) => ({ k: t, v: T.r(wAll[j]), show: seen[j] ? String(T.r(wAll[j])) : '0 (masked)', cls: j === best ? 'win' : (seen[j] ? '' : 'dim') })) }
    });

    const dv = V[0].length;
    const out = Array(dv).fill(0);
    idx.forEach((j, n) => {
      const part = V[j].map(x => w[n] * x);
      part.forEach((x, i) => { out[i] += x; });
      frames.push({
        note: `Take ${T.r(w[n])} × value of <b>${toks[j]}</b> [${V[j].join(', ')}] = [${part.map(x => T.r(x)).join(', ')}] and add it to the output.`,
        arrays: [
          { label: 'value of ' + toks[j], values: V[j] },
          { label: 'output so far', values: out.map(x => T.r(x)), cls: Object.fromEntries(out.map((_, i) => [i, 'ok'])) }
        ],
        vars: { weight: T.r(w[n]) }
      });
    });

    frames.push({
      note: `The new vector for <b>${me}</b> is [${out.map(x => T.r(x)).join(', ')}]: a blend of the values, mostly from ${toks[best]}. The same word gets a different vector in a different sentence; that is how context changes meaning.`,
      arrays: [
        { label: `${me} before (its own value)`, values: V[pos - 1] },
        { label: `${me} after attention`, values: out.map(x => T.r(x)), cls: Object.fromEntries(out.map((_, i) => [i, 'ans'])) }
      ],
      done: true, result: `[${out.map(x => T.r(x)).join(', ')}]`, resultLabel: 'Output vector'
    });
    return frames;
  }
});
