TRACE.register('embeddings', {
  inputs: [
    { id: 'sentences', label: 'Sentences (one per line)', type: 'textarea', value: 'i drink hot tea in the morning\na cup of hot tea with milk\nwe drink tea after the cricket match\ni drink hot coffee at work\na cup of coffee with milk\nwe play cricket with a bat and ball\nthe cricket team won the match\nwe play football with a ball\nthe football team lost the match\nour team will play football today' },
    { id: 'words', label: 'Words to build vectors for', value: 'tea coffee cricket football' },
    { id: 'context', label: 'Context words to count', value: 'drink hot cup milk play ball team match' },
    { id: 'pick', label: 'Find the neighbours of', value: 'tea' }
  ],
  run(inp, T) {
    const lines = T.lines(inp.sentences).map(l => l.toLowerCase());
    T.check(lines.length > 0, 'Type at least one sentence, one per line.');
    T.check(lines.length <= 15, 'Use 15 sentences or fewer so the steps stay readable.');
    const words = T.words(inp.words.toLowerCase());
    const ctx = T.words(inp.context.toLowerCase());
    T.check(words.length >= 2 && words.length <= 6, 'Give between 2 and 6 words to build vectors for.');
    T.check(new Set(words).size === words.length, 'Each word should appear only once in the list.');
    T.check(ctx.length >= 2 && ctx.length <= 10, 'Give between 2 and 10 context words.');
    const pick = T.str(inp.pick).toLowerCase();
    T.check(words.includes(pick), `"${pick || '(empty)'}" is not in the list of words. Choose one of: ${words.join(', ')}.`);

    const vec = Object.fromEntries(words.map(w => [w, ctx.map(() => 0)]));
    const table = (hl) => ({
      title: 'co-occurrence counts (rows: words, columns: context words)',
      rowLabels: words, colLabels: ctx,
      cells: words.map(w => vec[w].slice()), cls: hl || {}
    });
    const frames = [];
    frames.push({
      note: 'A one-hot vector gives each word its own slot, so every pair of different words has cosine 0: tea is as far from coffee as from football. Instead we describe each word by the <b>company it keeps</b>: how many sentences it shares with each context word.',
      table: table()
    });

    lines.forEach((line, n) => {
      const here = line.split(/\s+/);
      const ws = words.filter(w => here.includes(w));
      const cs = ctx.filter(c => here.includes(c));
      const hl = {};
      ws.forEach(w => cs.forEach(c => {
        const i = words.indexOf(w), j = ctx.indexOf(c);
        vec[w][j] += 1;
        hl[i + ',' + j] = 'cur';
      }));
      let note;
      if (!ws.length) note = `Sentence ${n + 1}: "${line}". None of our words is here, so nothing is counted.`;
      else if (!cs.length) note = `Sentence ${n + 1}: "${line}". It has <b>${ws.join(', ')}</b> but no context word, so nothing is counted.`;
      else note = `Sentence ${n + 1}: "${line}". It has <b>${ws.join(', ')}</b> together with <b>${cs.join(', ')}</b>, so add 1 to each of those cells.`;
      frames.push({ note, table: table(hl) });
    });

    const len = a => Math.sqrt(a.reduce((s, x) => s + x * x, 0));
    const a = vec[pick];
    frames.push({
      note: `Each row is now a vector. The vector for <b>${pick}</b> is [${a.join(', ')}]. Words used in similar sentences get similar rows.`,
      arrays: [{ label: pick, values: a, cls: Object.fromEntries(a.map((x, i) => [i, x ? 'win' : ''])) }],
      vars: { length: T.r(len(a)) }
    });
    T.check(len(a) > 0, `"${pick}" never appears next to a context word, so its vector is all zeros and has no direction.`);

    const results = [];
    words.filter(w => w !== pick).forEach(w => {
      const b = vec[w];
      const prod = a.map((x, i) => x * b[i]);
      const dot = prod.reduce((s, x) => s + x, 0);
      const lb = len(b);
      const cos = lb === 0 ? 0 : dot / (len(a) * lb);
      results.push({ w, cos });
      frames.push({
        note: lb === 0 ? `<b>${w}</b> has an all-zero vector, so we treat its cosine as 0.` :
          `${pick} against <b>${w}</b>: dot = ${prod.join(' + ')} = ${dot}. Cosine = ${dot} ÷ (${T.r(len(a))} × ${T.r(lb)}) = <b>${T.r(cos)}</b>.`,
        arrays: [
          { label: pick, values: a, cls: Object.fromEntries(prod.map((x, i) => [i, x ? 'cur' : ''])) },
          { label: w, values: b, cls: Object.fromEntries(prod.map((x, i) => [i, x ? 'cur' : ''])) }
        ],
        vars: { dot, ['|' + pick + '|']: T.r(len(a)), ['|' + w + '|']: T.r(lb), cosine: T.r(cos) }
      });
    });

    results.sort((x, y) => y.cos - x.cos);
    frames.push({
      note: `Ranked by cosine, the nearest neighbour of <b>${pick}</b> is <b>${results[0].w}</b>. The program was never told what these words mean; it only counted neighbours.`,
      bars: { label: `cosine similarity to ${pick}`, max: 1, items: results.map((r, i) => ({ k: r.w, v: T.r(r.cos), show: String(T.r(r.cos)), cls: i === 0 ? 'ans' : '' })) },
      done: true, result: `${results[0].w} (${T.r(results[0].cos)})`, resultLabel: 'Nearest neighbour'
    });
    return frames;
  }
});
