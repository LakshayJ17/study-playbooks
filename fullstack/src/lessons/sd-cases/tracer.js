TRACE.register('sd-cases', {
  inputs: [
    { id: 'cap', label: 'Bucket capacity (tokens)', value: '3' },
    { id: 'rate', label: 'Refill rate (tokens per second)', value: '1' },
    { id: 'times', label: 'Request times in seconds', value: '0 0.2 0.4 0.6 1.0 1.5 3.0 3.1 3.2 3.3' }
  ],
  run(inp, T) {
    const cap = T.int(inp.cap, 'Bucket capacity');
    T.check(cap >= 1 && cap <= 100, 'Capacity should be a whole number from 1 to 100.');
    const rate = T.num(inp.rate, 'Refill rate');
    T.check(rate > 0 && rate <= 100, 'Refill rate should be above 0 and at most 100 tokens per second.');
    const times = T.nums(inp.times, 'Request times');
    T.check(times.length <= 30, 'Use 30 requests or fewer so every step stays readable.');
    T.check(times.every(t => t >= 0), 'Request times cannot be negative.');
    T.check(times.every((t, i) => i === 0 || t >= times[i - 1]), 'List the request times in order, earliest first.');

    const clean = x => Math.round(x * 1e9) / 1e9;   // keeps tiny floating-point errors out of decisions
    const frames = [];
    const rows = [];
    let tokens = cap, last = null, passed = 0;
    const bar = (v, cls) => ({ label: 'tokens in the bucket', max: cap, items: [{ k: 'tokens', v: T.r(v), show: `${T.r(v)} of ${cap}`, cls }] });

    frames.push({
      note: `The bucket starts <b>full</b> with ${cap} token${cap === 1 ? '' : 's'}. Each request must take 1 token. Tokens drip back at ${rate} per second, but the bucket never holds more than ${cap}. So bursts of up to ${cap} pass, and the long-run rate is ${rate} per second.`,
      bars: bar(tokens, 'win'),
      vars: { capacity: cap, 'refill per s': rate }
    });

    times.forEach((t, i) => {
      let refillNote;
      if (last === null) {
        refillNote = 'This is the first request, so there is nothing to refill.';
      } else {
        const gap = clean(t - last);
        const add = clean(gap * rate);
        const before = tokens;
        tokens = clean(Math.min(cap, tokens + add));
        refillNote = `${T.r(gap)} s since the last request adds ${T.r(gap)} × ${rate} = ${T.r(add)} token${add === 1 ? '' : 's'}: ${T.r(before)} → ${T.r(tokens)}${tokens === cap && before + add > cap ? ' (capped at ' + cap + ')' : ''}.`;
      }
      last = t;
      const before = tokens;
      const ok = tokens >= 1;
      if (ok) { tokens = clean(tokens - 1); passed++; }
      rows.push([T.r(t), T.r(before), ok ? 'PASS' : '429', T.r(tokens)]);
      const cls = {};
      rows.forEach((row, r) => { cls[r + ',2'] = row[2] === 'PASS' ? 'ok' : 'bad'; });
      [0, 1, 3].forEach(c => { cls[i + ',' + c] = 'cur'; });
      frames.push({
        note: `Request ${i + 1} at t = ${T.r(t)} s. ${refillNote} ${ok
          ? `There is at least 1 token, so it <b>passes</b> and takes one: ${T.r(before)} → ${T.r(tokens)}.`
          : `${T.r(before)} is less than 1 token, so it is <b>rejected</b> with HTTP 429 and a Retry-After header.`}`,
        bars: bar(tokens, ok ? 'ok' : 'bad'),
        table: { colLabels: ['time (s)', 'tokens before', 'result', 'tokens after'], cells: rows.map(r => r.slice()), cls },
        vars: { passed, rejected: i + 1 - passed }
      });
    });

    frames.push({
      note: `Done: <b>${passed} of ${times.length}</b> requests passed. Notice the shape: the first burst used the stored tokens, later requests had to wait for tokens to drip back. In a real system this state (tokens and last time) lives per API key in a shared store such as Redis, updated in one atomic step.`,
      bars: bar(tokens, 'win'),
      table: { colLabels: ['time (s)', 'tokens before', 'result', 'tokens after'], cells: rows.map(r => r.slice()), cls: Object.fromEntries(rows.map((r, k) => [k + ',2', r[2] === 'PASS' ? 'ok' : 'bad'])) },
      vars: { passed, rejected: times.length - passed },
      done: true,
      result: `${passed} of ${times.length} passed`,
      resultLabel: 'Token bucket'
    });
    return frames;
  }
});
