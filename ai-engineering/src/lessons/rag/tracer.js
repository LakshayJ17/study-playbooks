TRACE.register('rag', {
  inputs: [
    { id: 'q', label: 'Question', value: 'Is there a fee refund?' },
    {
      id: 'chunks', label: 'Chunks (one per line)', type: 'textarea', rows: 4,
      value: 'Full refund of the fee before the term starts.\nNo refund after the exams begin.\nThe hostel fee includes mess, laundry and wifi.\nLibrary books are lent for two weeks.'
    },
    { id: 'k', label: 'How many chunks to keep (k)', value: '2' }
  ],
  run(inp, T) {
    // The same stop words as lab 16_rag_bot.py: very common words that say little about the topic.
    const STOP = new Set(('a an the is are was were be been of to in on at for and or but by with from as it its ' +
      'this that there if i my me you your we our can do does did how what when which who will would should').split(' '));
    const words = s => (String(s).toLowerCase().match(/[a-z0-9]+/g) || []).filter(w => !STOP.has(w));
    const counts = ws => { const c = {}; ws.forEach(w => { c[w] = (c[w] || 0) + 1; }); return c; };
    const len = c => Math.sqrt(Object.values(c).reduce((s, n) => s + n * n, 0));

    T.check(T.str(inp.q) !== '', 'Type a question first.');
    const qw = words(inp.q);
    T.check(qw.length > 0, 'The question has only very common words like "is" and "the". Add a topic word such as fee or refund.');
    T.check(qw.length <= 12, 'Keep the question short (12 topic words or fewer) so the steps stay readable.');
    const texts = T.lines(inp.chunks);
    T.check(texts.length >= 1, 'Type at least one chunk, one per line.');
    T.check(texts.length <= 8, 'Use 8 chunks or fewer so the steps stay readable.');
    texts.forEach((t, i) => T.check(t.split(/\s+/).length <= 40, `Chunk ${i + 1} is long. Keep each chunk to 40 words or fewer here.`));
    const k = T.int(inp.k, 'k');
    T.check(k >= 1 && k <= texts.length, `k must be between 1 and ${texts.length}, the number of chunks.`);

    const qc = counts(qw);
    const ql = len(qc);
    const frames = [];
    frames.push({
      note: `First the question becomes a <b>word-count vector</b>. We drop very common words (is, there, a, the ...) because they appear in every chunk and say nothing about the topic. What is left: <b>${Object.keys(qc).join(', ')}</b>.`,
      arrays: [{ label: 'question words, each counted once', values: Object.keys(qc), idx: false }],
      vars: { 'question length': `√${Object.values(qc).reduce((s, n) => s + n * n, 0)} = ${T.r(ql)}` }
    });

    const scores = texts.map(() => null);
    const barItems = (cur) => texts.map((t, i) => ({
      k: `chunk ${i + 1}`, v: scores[i] == null ? 0 : scores[i], show: scores[i] == null ? '...' : String(scores[i]),
      cls: i === cur ? 'cur' : ''
    }));
    texts.forEach((t, i) => {
      const cw = words(t);
      const cc = counts(cw);
      const keys = Object.keys(cc);
      const dot = keys.reduce((s, w) => s + cc[w] * (qc[w] || 0), 0);
      const cl = len(cc);
      const cos = cl === 0 ? 0 : dot / (ql * cl);
      scores[i] = T.r(cos);
      const shared = keys.filter(w => qc[w]);
      const cls = {};
      keys.forEach((w, j) => { cls[j] = qc[w] ? 'ok' : 'dim'; });
      const sumSq = Object.values(cc).reduce((s, n) => s + n * n, 0);
      frames.push({
        note: cl === 0
          ? `Chunk ${i + 1} has no topic words at all, so its score is 0.`
          : `Chunk ${i + 1}: it shares <b>${shared.length ? shared.join(', ') : 'no words'}</b> with the question, so the dot product is ${dot}. ` +
            `Cosine = ${dot} ÷ (${T.r(ql)} × √${sumSq}) = ${dot} ÷ ${T.r(ql * cl)} = <b>${scores[i]}</b>.` +
            (dot === 0 ? ' Nothing in common means a score of 0.' : ''),
        arrays: [{ label: `chunk ${i + 1} words (green = also in the question)`, values: keys.length ? keys : ['(none)'], cls, idx: false }],
        bars: { label: 'scores so far (cosine, 0 to 1)', max: 1, items: barItems(i) },
        vars: { shared: shared.length, dot, '|question|': T.r(ql), [`|chunk ${i + 1}|`]: T.r(cl) }
      });
    });

    const order = T.range(texts.length).sort((a, b) => scores[b] - scores[a] || a - b);
    const picked = order.slice(0, k).filter(i => scores[i] > 0);
    frames.push({
      note: `Sort by score, biggest first, and keep the top ${k}. ` +
        (picked.length ? `Those are ${picked.map(i => `chunk ${i + 1} (${scores[i]})`).join(' and ')}. These few chunks are all the model will see.` +
          (picked.length < k ? ' A chunk with score 0 is never kept: it shares no word with the question.' : '')
          : 'Every score is 0, so nothing is kept.'),
      bars: {
        label: `ranked; blue = kept (top ${k})`, max: 1,
        items: order.map(i => ({ k: `chunk ${i + 1}`, v: scores[i], show: String(scores[i]), cls: picked.includes(i) ? 'win' : 'dim' }))
      }
    });

    if (!picked.length) {
      frames.push({
        note: 'No chunk matches. A good RAG app does not send an empty prompt and hope: it tells the user the documents do not cover this, or the model is told to say "I do not know".',
        msgs: [{ role: 'assistant', title: 'answer', text: 'The handbook does not say.' }],
        done: true, result: 'no matching chunk', resultLabel: 'Retrieved'
      });
      return frames;
    }

    const sources = picked.map((i, n) => `<source id="${n + 1}">${texts[i]}</source>`).join('\n');
    frames.push({
      note: 'Put the kept chunks into the prompt as <b>numbered sources</b>, with rules: answer only from them, cite like [1], and say so when they do not answer the question. Only these few lines go to the model, not the whole document.',
      msgsLabel: 'the prompt sent to the model',
      msgs: [
        { role: 'system', title: 'system', text: 'Answer only from the sources. After each fact, cite its source like [1]. If the sources do not say, reply that the handbook does not say. Do not guess.' },
        { role: 'user', title: 'user', text: `${sources}\n\nQuestion: ${T.str(inp.q)}` }
      ],
      done: true,
      result: picked.map(i => `chunk ${i + 1} (${scores[i]})`).join(', '),
      resultLabel: `Top ${k}`
    });
    return frames;
  }
});
