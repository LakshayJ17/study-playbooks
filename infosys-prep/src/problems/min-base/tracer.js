TRACE.register('min-base', {
  inputs: [
    { id: 'm', label: 'm (the number)', value: '41' }
  ],
  run(inp, T) {
    const m = T.int(inp.m, 'M');
    T.check(m >= 1 && m <= 3000, 'Use M from 1 to 3000 here so the steps stay short. The real code handles up to 10^12.');
    const frames = [];
    const digitsOf = (x, b) => { const d = []; while (x > 0) { d.unshift(x % b); x = Math.floor(x / b); } return d; };

    if (m <= 2) {
      const ans = m + 1;
      frames.push({
        note: m === 1 ? 'M = 1 is the single digit "1" in base 2. That already counts as identical digits.' : 'M = 2 is "10" in base 2 (digits differ) but the single digit "2" in base 3.',
        arrays: [{ label: `${m} in base ${ans}`, values: digitsOf(m, ans), cls: { 0: 'ans' } }],
        done: true, result: String(ans), vars: { m }
      });
      return frames;
    }

    frames.push({
      note: `Part 1: try every base with base * base &le; ${m}, that is base = 2 to ${Math.floor(Math.sqrt(m))}. In these bases ${m} has 3 or more digits, so all_same(m, base) checks them one by one.`,
      vars: { m, base: 2 }
    });

    for (let b = 2; b * b <= m; b++) {
      const d = digitsOf(m, b);
      const same = d.every(x => x === d[0]);
      const cls = {};
      d.forEach((x, i) => { cls[i] = same ? 'ok' : (x === d[0] ? 'win' : 'bad'); });
      frames.push({
        note: `base = ${b}: ${m} is written as ${d.join(' ')}. ` + (same ? 'All digits match. Found it.' : 'The digits differ, so all_same is false.'),
        arrays: [{ label: `base ${b}`, values: d, cls }],
        vars: { m, base: b }
      });
      if (same) {
        frames.push({ note: `all_same(m, ${b}) is true, so the code prints base = <b>${b}</b> and stops.`, done: true, result: String(b), vars: { m, base: b } });
        return frames;
      }
    }

    frames.push({
      note: `No small base worked. Part 2: in every bigger base ${m} has only 2 digits, and two equal digits "d d" mean ${m} = d &times; (base + 1). We look at divisors d of ${m} with d * d &le; ${m}. Each gives b = ${m} / d - 1, valid only if b &gt; d. We start with best = ${m} - 1 = ${m - 1}.`,
      vars: { m, best: m - 1 }
    });
    let best = m - 1;
    for (let d = 1; d * d <= m; d++) {
      if (m % d !== 0) continue;
      const b = m / d - 1;
      const ok = b > d;
      if (ok && b < best) best = b;
      frames.push({
        note: `d = ${d} divides ${m}. b = ${m} / ${d} - 1 = ${b}. ` + (ok ? `b &gt; d, so "${d} ${d}" in base ${b} is valid, and best = ${best}.` : `b is not bigger than d = ${d}, so this base is not allowed.`),
        arrays: ok ? [{ label: `base ${b}`, values: [d, d], cls: { 0: 'ok', 1: 'ok' } }] : undefined,
        vars: { d, b, best }
      });
    }
    frames.push({
      note: `The loop ends when d * d &gt; ${m}. The code prints best = <b>${best}</b>: in base ${best}, ${m} is written as ${digitsOf(m, best).join(' ')}.`,
      arrays: [{ label: `base ${best}`, values: digitsOf(m, best), cls: { 0: 'ans', 1: 'ans' } }],
      done: true, result: String(best), vars: { best }
    });
    return frames;
  }
});
