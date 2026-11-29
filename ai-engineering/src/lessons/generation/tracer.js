TRACE.register('generation', {
  inputs: [
    { id: 'words', label: 'Candidate next words', value: 'tea coffee milk water soup' },
    { id: 'scores', label: 'Model scores for them', value: '4 3 2.5 1 0' },
    { id: 'temp', label: 'Temperature (above 0)', value: '1' },
    { id: 'k', label: 'Top-k (0 = off)', value: '0' },
    { id: 'p', label: 'Top-p (1 = off)', value: '0.9' },
    { id: 'r', label: 'Random number r (0 to 1)', value: '0.7' }
  ],
  run(inp, T) {
    const words = T.words(inp.words);
    const scores = T.nums(inp.scores, 'Scores');
    T.check(words.length >= 2 && words.length <= 10, 'Give between 2 and 10 candidate words.');
    T.check(words.length === scores.length, `There are ${words.length} words but ${scores.length} scores. Give one score per word.`);
    T.check(scores.every(s => Math.abs(s) <= 50), 'Keep the scores between -50 and 50.');
    const temp = T.num(inp.temp, 'Temperature');
    T.check(temp >= 0.05 && temp <= 10, 'Use a temperature between 0.05 and 10. (Temperature 0 means greedy: just take the top word.)');
    const k = T.int(inp.k, 'Top-k');
    T.check(k >= 0 && k <= words.length, `Top-k should be between 0 (off) and ${words.length}.`);
    const p = T.num(inp.p, 'Top-p');
    T.check(p > 0 && p <= 1, 'Top-p should be above 0 and at most 1 (1 = off).');
    const r = T.num(inp.r, 'Random number');
    T.check(r >= 0 && r < 1, 'The random number should be at least 0 and below 1.');

    const frames = [];
    const bars = (label, vals, cls, show, max) => ({
      label, max, items: words.map((w, i) => ({ k: w, v: T.r(Math.abs(vals[i])), show: show ? show(i) : String(T.r(vals[i])), cls: cls ? cls(i) : '' }))
    });
    frames.push({
      note: 'The model has produced one <b>score</b> for every candidate next token. Real models score the whole vocabulary (tens of thousands of tokens); we use a handful.',
      bars: bars('scores from the model', scores)
    });

    const scaled = scores.map(s => s / temp);
    frames.push({
      note: `Divide every score by the temperature ${temp}. ` + (temp < 1 ? 'Below 1 the gaps between scores grow, so the top word will win more often.' :
        temp > 1 ? 'Above 1 the gaps shrink, so unlikely words get more of a chance.' : 'At 1 nothing changes: these are the model\'s own odds.'),
      bars: bars(`scores ÷ ${temp}`, scaled),
      vars: { temperature: temp }
    });

    const m = Math.max(...scaled);
    const ex = scaled.map(s => Math.exp(s - m));     // subtracting the max keeps e^x from overflowing
    const z = ex.reduce((a, b) => a + b, 0);
    const prob = ex.map(e => e / z);
    const small = scaled.every(s => Math.abs(s) <= 30);      // only then are the raw e^x values readable
    frames.push({
      note: 'Softmax turns the scaled scores into probabilities: e to the power of each, divided by the total. They are all positive and add up to 1.',
      bars: bars('probabilities', prob, null, null, 1),
      vars: small ? { 'e^x values': scaled.map(s => T.r(Math.exp(s))), total: T.r(scaled.reduce((a, s) => a + Math.exp(s), 0)) } : {}
    });

    // order from most to least likely (stable, so ties keep the typed order)
    const order = words.map((_, i) => i).sort((a, b) => prob[b] - prob[a]);
    let keep = new Set(order);
    const sortedBars = (label, vals, show) => ({
      label, max: 1,
      items: order.map(i => ({ k: words[i], v: T.r(keep.has(i) ? vals[i] : 0), show: keep.has(i) ? (show ? show(i) : String(T.r(vals[i]))) : 'removed', cls: keep.has(i) ? '' : 'dim' }))
    });

    let cur = prob.slice();
    const renorm = () => {
      const tot = [...keep].reduce((s, i) => s + cur[i], 0);
      cur = cur.map((x, i) => (keep.has(i) ? x / tot : 0));
      return tot;
    };

    if (k > 0 && k < words.length) {
      keep = new Set(order.slice(0, k));
      frames.push({
        note: `<b>Top-k = ${k}</b>: keep only the ${k} most likely words and remove the rest, however the probabilities look.`,
        bars: sortedBars(`top-${k}`, cur)
      });
      const tot = renorm();
      frames.push({
        note: `The kept words add up to ${T.r(tot)}, not 1, so divide each by ${T.r(tot)} (<b>renormalise</b>).`,
        bars: sortedBars('after renormalising', cur)
      });
    } else {
      frames.push({ note: 'Top-k is off, so no word is removed by count.', bars: sortedBars('sorted by probability', cur) });
    }

    if (p < 1) {
      let run = 0;
      const kept = [];
      for (const i of order) {
        if (!keep.has(i)) continue;
        kept.push(i);
        run += cur[i];
        if (run >= p - 1e-12) break;
      }
      keep = new Set(kept);
      frames.push({
        note: `<b>Top-p = ${p}</b>: walk down the list adding probabilities until the total reaches ${p}. That happens after ${kept.length} word${kept.length > 1 ? 's' : ''} (total ${T.r(run)}). The rest are removed. A confident model keeps fewer words.`,
        bars: sortedBars(`top-p ${p}`, cur),
        vars: { 'running total': T.r(run) }
      });
      const tot = renorm();
      frames.push({
        note: `Renormalise: divide each kept probability by ${T.r(tot)} so they add up to 1 again.`,
        bars: sortedBars('final probabilities', cur)
      });
    } else {
      frames.push({ note: 'Top-p is off (1), so every remaining word stays.', bars: sortedBars('final probabilities', cur) });
    }

    let acc = 0, pick = -1;
    const live = order.filter(i => keep.has(i));
    for (const i of live) {
      acc += cur[i];
      const hit = r < acc - 1e-12 || i === live[live.length - 1];
      frames.push({
        note: hit ? `Running total ${T.r(acc)} is now above r = ${r}, so r lands inside <b>${words[i]}</b>.` :
          `Pick with a random number r = ${r}. Imagine the bars laid end to end from 0 to 1. After <b>${words[i]}</b> the running total is ${T.r(acc)}, still not above r.`,
        bars: { label: 'walking along the final probabilities', max: 1, items: live.map(j => ({ k: words[j], v: T.r(cur[j]), show: String(T.r(cur[j])), cls: j === i ? 'cur' : '' })) },
        vars: { r, 'running total': T.r(acc) }
      });
      if (hit) { pick = i; break; }
    }
    frames.push({
      note: `The model writes <b>${words[pick]}</b>, appends it to the text and runs again for the next token. A different r could give a different word; that is why the same prompt can give different answers.`,
      bars: { label: 'final probabilities', max: 1, items: live.map(j => ({ k: words[j], v: T.r(cur[j]), show: String(T.r(cur[j])), cls: j === pick ? 'ans' : '' })) },
      done: true, result: words[pick], resultLabel: 'Next token'
    });
    return frames;
  }
});
