TRACE.register('exercises', {
  inputs: [
    { id: 'energy', label: 'energy (starting energy)', value: '6' },
    { id: 'drains', label: 'drains (energy each exercise removes)', value: '1 2' }
  ],
  run(inp, T) {
    let energy = T.int(inp.energy, 'energy');
    const input = T.ints(inp.drains, 'drains');
    T.check(energy >= 1, 'Starting energy should be at least 1.');
    T.check(input.length >= 1, 'Give at least one exercise.');
    T.check(input.length <= 8, 'Use 8 exercises or fewer so the steps stay readable.');
    T.check(input.every(drain => drain > 0), 'Each exercise should remove a positive amount of energy.');

    const drains = [...input].sort((first, second) => second - first);   // the code sorts drains, biggest first
    const frames = [];
    frames.push({
      note: `Sort drains from strongest to weakest: ${drains.join(', ')}. The strongest exercises get us tired fastest. count starts at 0.`,
      arrays: [{ label: 'drains (sorted)', values: [...drains] }],
      vars: { energy, count: 0 }
    });

    let count = 0;
    for (let i = 0; i < drains.length; i++) {
      const drain = drains[i];
      for (let use = 0; use < 2; use++) {
        const before = energy;
        energy -= drain;
        count++;
        const cls = {};
        for (let j = 0; j < i; j++) cls[j] = 'dim';
        cls[i] = 'cur';
        const tired = energy <= 0;
        frames.push({
          note: `drain = ${drain}, use ${use + 1} of 2. energy = ${before} &minus; ${drain} = ${energy}, and count becomes ${count}.` +
            (tired ? ' energy is 0 or less, so we are tired and do no more exercises.' : ` energy is still above 0.`),
          arrays: [{ label: 'drains (sorted)', values: [...drains], cls, ptrs: { [i]: 'i' } }],
          vars: { drain, use: use + 1, energy, count }
        });
        if (tired) {
          frames.push({
            note: `We needed <b>${count}</b> exercise${count === 1 ? '' : 's'}. The code prints count = ${count}.`,
            arrays: [{ label: 'drains (sorted)', values: [...drains], cls: Object.assign({}, cls, { [i]: 'ans' }) }],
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
      arrays: [{ label: 'drains (sorted)', values: [...drains], cls: Object.fromEntries(drains.map((_, i) => [i, 'bad'])) }],
      done: true,
      result: '-1',
      vars: { energy, count }
    });
    return frames;
  }
});
