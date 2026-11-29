TRACE.register('softmax', {
  inputs: [
    { id: 'scores', label: 'Scores (logits)', value: '2.0 1.0 0.1' },
    { id: 'names', label: 'Names for the choices (optional)', value: 'mat sofa moon' },
    { id: 'temp', label: 'Temperature T', value: '1' }
  ],
  run(inp, T) {
    const s = T.nums(inp.scores, 'Scores');
    T.check(s.length >= 2 && s.length <= 8, 'Give between 2 and 8 scores so the steps stay readable.');
    let names = T.words(inp.names);
    if (!names.length) names = s.map((_, i) => 'choice ' + (i + 1));
    T.check(names.length === s.length, `There are ${s.length} scores but ${names.length} names. Give one name per score, or leave the names box empty.`);
    const t = T.num(inp.temp, 'Temperature');
    T.check(t > 0, 'Temperature must be bigger than 0. Try 0.5, 1 or 2.');
    T.check(t <= 100, 'Use a temperature of 100 or less.');
    const big = x => (Math.abs(x) >= 1e6 ? x.toExponential(2) : T.r(x));
    const frames = [];
    const n = s.length;

    frames.push({
      note: `The model gave each choice a raw <b>score</b> (a logit). Scores can be any number, even negative, and they do not add up to anything in particular. Softmax will turn them into probabilities that add up to 1.`,
      arrays: [{ label: 'choice', values: names, idx: false }, { label: 'score', values: s.map(big), idx: false }]
    });

    let z = s.map(x => x / t);
    const how = t === 1 ? 'T = 1, so dividing changes nothing.'
      : t < 1 ? `Dividing by ${t} (less than 1) makes every gap between scores bigger, so the top choice will win by more.`
        : `Dividing by ${t} (more than 1) makes every gap between scores smaller, so the probabilities will come out flatter.`;
    frames.push({
      note: `<b>Temperature</b>: divide every score by T before anything else. ${how}`,
      arrays: [{ label: 'choice', values: names, idx: false }, { label: `score ÷ ${t}`, values: z.map(big), idx: false, cls: Object.fromEntries(T.range(n).map(i => [i, 'cur'])) }],
      vars: { T: t }
    });

    const top = Math.max(...z);
    if (top > 20 || top < -20) {
      z = z.map(x => x - top);
      frames.push({
        note: `These numbers are far from 0, and e to a big power overflows (e^1000 is too large for a computer number). So we <b>subtract the largest value, ${big(top)}</b>, from all of them. The probabilities do not change, because softmax only cares about the gaps.`,
        arrays: [{ label: 'choice', values: names, idx: false }, { label: 'after subtracting the largest', values: z.map(big), idx: false, cls: Object.fromEntries(T.range(n).map(i => [i, 'ok'])) }]
      });
    }

    const ex = [];
    for (let i = 0; i < n; i++) {
      ex.push(Math.exp(z[i]));
      const why = i === 0 ? 'e is about 2.718. Raising it to the score gives a positive number, and a bigger score always gives a bigger result.'
        : z[i] < 0 ? 'A negative number still gives a positive result, just a small one.'
          : Math.abs(z[i]) < 0.5 ? 'A number near 0 gives a result near 1, because e^0 = 1.'
            : 'Each extra 1 in the score multiplies the result by about 2.718, so the gaps between choices grow.';
      frames.push({
        note: `${names[i]}: e^${big(z[i])} = <b>${big(ex[i])}</b>. ${why}`,
        arrays: [
          { label: 'choice', values: names, idx: false },
          { label: 'number going in', values: z.map(big), idx: false, cls: { [i]: 'cur' } },
          { label: 'e^x', values: T.range(n).map(k => (k <= i ? big(ex[k]) : '?')), idx: false, cls: { [i]: 'ok' } }
        ]
      });
    }

    const sum = ex.reduce((a, b) => a + b, 0);
    frames.push({
      note: `Add them all: ${ex.map(big).join(' + ')} ≈ <b>${big(sum)}</b> (the computer adds the unrounded values). Dividing by this total is what makes the answers add up to 1.`,
      bars: { label: 'e^x for each choice', items: T.range(n).map(k => ({ k: names[k], v: T.r(ex[k] / Math.max(...ex)), show: String(big(ex[k])) })) },
      vars: { sum: big(sum) }
    });

    const p = ex.map(e => e / sum);
    for (let i = 0; i < n; i++) {
      frames.push({
        note: `${names[i]}: ${big(ex[i])} ÷ ${big(sum)} = <b>${T.r(p[i])}</b>, about ${T.r(p[i] * 100, 1)}%.`,
        bars: { label: 'probability', max: 1, items: T.range(n).map(k => ({ k: names[k], v: k <= i ? T.r(p[k]) : 0, show: k <= i ? String(T.r(p[k])) : '?', cls: k === i ? 'cur' : '' })) },
        vars: { sum: big(sum) }
      });
    }

    const best = p.indexOf(Math.max(...p));
    const tip = t === 1 ? 'Try T = 0.5 to make it sharper, or T = 2 to make it flatter.'
      : t < 1 ? 'A low temperature made the top choice even more likely.' : 'A high temperature spread the probability more evenly.';
    frames.push({
      note: `Done. Every probability is between 0 and 1, they add up to ${T.r(p.reduce((a, b) => a + b, 0))}, and the order of the scores is kept. ${tip}`,
      bars: { label: 'probability', max: 1, items: T.range(n).map(k => ({ k: names[k], v: T.r(p[k]), show: String(T.r(p[k])), cls: k === best ? 'ans' : '' })) },
      done: true, result: `${names[best]} ${T.r(p[best])}`, resultLabel: 'Most likely'
    });
    return frames;
  }
});
