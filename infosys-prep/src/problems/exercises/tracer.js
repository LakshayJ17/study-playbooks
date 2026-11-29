TRACE.register('exercises', {
  inputs: [
    { id: 'e', label: 'energy (starting energy E)', value: '6' },
    { id: 'a', label: 'drain (energy each exercise removes)', value: '1 2' }
  ],
  run(inp, T) {
    let energy = T.int(inp.e, 'energy');
    const input = T.ints(inp.a, 'drain');
    T.check(energy >= 1, 'Starting energy should be at least 1.');
    T.check(input.length >= 1, 'Give at least one exercise.');
    T.check(input.length <= 8, 'Use 8 exercises or fewer so the steps stay readable.');
    T.check(input.every(x => x > 0), 'Each exercise should remove a positive amount of energy.');

    const drain = [...input].sort((x, y) => y - x);   // the code sorts drain in place, biggest first
    const frames = [];
    frames.push({
      note: `Sort drain from strongest to weakest: ${drain.join(', ')}. The strongest exercises get us tired fastest. count starts at 0.`,
      arrays: [{ label: 'drain (sorted)', values: [...drain] }],
      vars: { energy, count: 0 }
    });

    let count = 0;
    for (let i = 0; i < drain.length; i++) {
      const d = drain[i];
      for (let t = 0; t < 2; t++) {
        const before = energy;
        energy -= d;
        count++;
        const cls = {};
        for (let j = 0; j < i; j++) cls[j] = 'dim';
        cls[i] = 'cur';
        const tired = energy <= 0;
        frames.push({
          note: `d = ${d}, t = ${t} (use ${t + 1} of 2). energy = ${before} - ${d} = ${energy}, and count becomes ${count}.` +
            (tired ? ' energy is 0 or less, so we are tired.' : ` energy is still above 0.`),
          arrays: [{ label: 'drain (sorted)', values: [...drain], cls, ptrs: { [i]: 'd' } }],
          vars: { d, t, energy, count }
        });
        if (tired) {
          frames.push({
            note: `We needed <b>${count}</b> exercise${count === 1 ? '' : 's'}. The code prints count = ${count}.`,
            arrays: [{ label: 'drain (sorted)', values: [...drain], cls: Object.assign({}, cls, { [i]: 'ans' }) }],
            done: true,
            result: String(count),
            vars: { energy, count }
          });
          return frames;
        }
      }
    }
    frames.push({
      note: `Every exercise has been done twice and energy is still ${energy}. It is impossible, so the answer is <b>-1</b>.`,
      arrays: [{ label: 'drain (sorted)', values: [...drain], cls: Object.fromEntries(drain.map((_, i) => [i, 'bad'])) }],
      done: true,
      result: '-1',
      vars: { energy, count }
    });
    return frames;
  }
});
