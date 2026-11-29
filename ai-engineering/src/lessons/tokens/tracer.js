TRACE.register('tokens', {
  inputs: [
    { id: 'corpus', label: 'Training text (words separated by spaces)', value: 'low low low low lower lower lowest newer newer wider' },
    { id: 'merges', label: 'Number of merges to learn', value: '6' },
    { id: 'word', label: 'New word to tokenize', value: 'slower' }
  ],
  run(inp, T) {
    const all = T.words(inp.corpus);
    T.check(all.length > 0, 'The training text is empty. Type a few words separated by spaces.');
    T.check(all.length <= 40, 'Use 40 words or fewer so the steps stay readable.');
    T.check(all.every(w => w.length <= 15), 'Keep each word to 15 characters or fewer.');
    const nMerges = T.int(inp.merges, 'Number of merges');
    T.check(nMerges >= 1 && nMerges <= 12, 'Choose between 1 and 12 merges.');
    const word = T.str(inp.word);
    T.check(word.length > 0, 'Type a new word to tokenize.');
    T.check(!/\s/.test(word) && word.length <= 15, 'The new word should be one word of 15 characters or fewer.');

    // count each distinct word, keeping the order in which words first appear
    const counts = new Map();
    all.forEach(w => counts.set(w, (counts.get(w) || 0) + 1));
    const distinct = [...counts.keys()];
    T.check(distinct.length <= 8, 'Use at most 8 different words so every word fits on screen.');
    const splits = {};
    distinct.forEach(w => { splits[w] = w.split(''); });
    const chars = all.reduce((s, w) => s + w.length, 0);
    const total = () => distinct.reduce((s, w) => s + splits[w].length * counts.get(w), 0);
    const view = (hl) => distinct.map(w => ({
      label: `${w}  (×${counts.get(w)})`,
      values: splits[w].slice(),
      cls: hl ? Object.fromEntries(splits[w].map((t, i) => [i, t === hl ? 'ok' : ''])) : {},
      idx: false
    }));
    const mergeList = (tokens, a, b) => {
      const out = [];
      for (let i = 0; i < tokens.length; i++) {
        if (i + 1 < tokens.length && tokens[i] === a && tokens[i + 1] === b) { out.push(a + b); i++; }
        else out.push(tokens[i]);
      }
      return out;
    };

    const frames = [];
    frames.push({
      note: `Start with every word split into single characters. The text has ${all.length} words and ${chars} characters, so right now it is <b>${chars} tokens</b>. Each box is one token.`,
      arrays: view(null),
      vars: { words: all.length, tokens: chars }
    });

    const merges = [];
    let tieSeen = false;
    const maxC = Math.max(...counts.values());
    for (let step = 1; step <= nMerges; step++) {
      const pairs = new Map();
      distinct.forEach(w => {
        const t = splits[w];
        for (let i = 0; i + 1 < t.length; i++) {
          const key = t[i] + '\u0000' + t[i + 1];
          pairs.set(key, (pairs.get(key) || 0) + counts.get(w));
        }
      });
      if (!pairs.size) {
        frames.push({ note: 'Every word is now a single token, so there are no pairs left to merge. Training stops early.', arrays: view(null) });
        break;
      }
      let best = null, bestN = -1;
      for (const [k, n] of pairs) if (n > bestN) { best = k; bestN = n; }   // first pair wins a tie
      const [a, b] = best.split('\u0000');
      const sorted = [...pairs.entries()].sort((x, y) => y[1] - x[1]).slice(0, 5);
      const tie = [...pairs.values()].filter(n => n === bestN).length > 1;
      frames.push({
        note: (step === 1 ? `Merge 1: count every pair of neighbouring tokens. ${maxC > 1 ? `A word that appears ${maxC} times adds ${maxC} to each of its pairs.` : 'Each word adds 1 to each of its pairs.'}` :
          `Merge ${step}: count the pairs again, now using the new tokens.`) +
          ` The most frequent pair is <b>${a} + ${b}</b> (${bestN} times).` +
          (tie ? (tieSeen ? ' Another tie: again the pair seen first wins.' : ' Other pairs have the same count; we take the one that appears first in the text. Real tokenizers also need some fixed tie rule.') : ''),
        bars: { label: 'most frequent neighbouring pairs', items: sorted.map(([k, n]) => ({ k: k.replace('\u0000', ' + '), v: n, show: String(n), cls: k === best ? 'win' : '' })) },
        vars: { merge: step }
      });
      if (tie) tieSeen = true;
      distinct.forEach(w => { splits[w] = mergeList(splits[w], a, b); });
      merges.push([a, b]);
      frames.push({
        note: `Replace every <b>${a}</b> followed by <b>${b}</b> with one new token <b>${a + b}</b>. The vocabulary grows by one, and the text gets shorter: ${total()} tokens now.`,
        arrays: view(a + b),
        vars: { merge: step, 'new token': a + b, tokens: total() }
      });
    }

    const base = [...new Set(all.join(''))].sort();
    const vocab = base.concat(merges.map(([a, b]) => a + b));
    const ids = {};
    vocab.forEach((t, i) => { if (!(t in ids)) ids[t] = i; });
    frames.push({
      note: `The vocabulary is every single character (${base.length}) plus one token per merge (${merges.length}). The small number above each box is its <b>token id</b>: the model only ever sees these numbers.`,
      arrays: [{ label: 'vocabulary (id above each token)', values: vocab, cls: Object.fromEntries(vocab.map((t, i) => [i, i >= base.length ? 'ok' : ''])) }],
      vars: { 'vocabulary size': vocab.length, 'text now': `${total()} tokens (was ${chars})` }
    });

    let toks = word.split('');
    frames.push({
      note: `Now tokenize a new word, <b>${word}</b>. Start from characters again, then replay the merges <b>in the order they were learned</b>.`,
      arrays: [{ label: word, values: toks.slice(), idx: false }]
    });
    merges.forEach(([a, b], i) => {
      const next = mergeList(toks, a, b);
      if (next.length === toks.length) return;   // this merge does not apply; skip quietly
      toks = next;
      frames.push({
        note: `Merge ${i + 1} (${a} + ${b} → ${a + b}) applies to this word.`,
        arrays: [{ label: word, values: toks.slice(), cls: Object.fromEntries(toks.map((t, k) => [k, t === a + b ? 'ok' : ''])), idx: false }]
      });
    });
    const unknown = toks.filter(t => !(t in ids));
    if (unknown.length) {
      frames.push({
        note: `The character(s) <b>${unknown.join(', ')}</b> never appeared in the training text, so they have no id. Real tokenizers avoid this by starting from the 256 possible <b>bytes</b>, so any text can be written.`,
        arrays: [{ label: word, values: toks, cls: Object.fromEntries(toks.map((t, k) => [k, t in ids ? '' : 'bad'])), idx: false }],
        done: true, result: 'unknown characters', resultLabel: 'Tokens'
      });
      return frames;
    }
    const idList = toks.map(t => ids[t]);
    frames.push({
      note: `<b>${word}</b> becomes ${toks.length} token${toks.length > 1 ? 's' : ''}: ${toks.join(' | ')}. The model receives the ids ${idList.join(', ')}. A word the tokenizer never saw still works, because it is built from known pieces.`,
      arrays: [
        { label: 'tokens', values: toks, cls: Object.fromEntries(toks.map((t, k) => [k, 'ans'])), idx: false },
        { label: 'token ids', values: idList, idx: false }
      ],
      done: true, result: `${toks.join(' | ')} → [${idList.join(', ')}]`, resultLabel: 'Tokens'
    });
    return frames;
  }
});
