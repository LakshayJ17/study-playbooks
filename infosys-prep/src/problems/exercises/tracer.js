TRACE.register('exercises', {
  inputs: [
    { id: 'energy', label: 'energy (your starting energy)', value: '6' },
    { id: 'drains', label: 'drains (the energy each exercise removes)', value: '1 2' }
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
      note: `You start with ${energy} energy. Each exercise removes some energy and can be done at most twice. We want the fewest exercises that bring energy to 0 or less. First sort drains from strongest to weakest: ${drains.join(', ')}. The strongest exercises tire us fastest. count (exercises done) starts at 0.`,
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
          note: `We do the exercise that removes ${drain} (use ${use + 1} of 2), because it is the strongest one we may still use. energy = ${before} &minus; ${drain} = ${energy}, and count becomes ${count}.` +
            (tired ? ' Energy is 0 or less, so we are tired and do no more exercises.' : ` Energy is still above 0, so we are not tired yet.`),
          arrays: [{ label: 'drains (sorted)', values: [...drains], cls, ptrs: { [i]: 'i' } }],
          vars: { drain, use: use + 1, energy, count }
        });
        if (tired) {
          frames.push({
            note: `We needed <b>${count}</b> exercise${count === 1 ? '' : 's'}. We always used the strongest exercise left, so no plan does it with fewer. The code prints count = ${count}.`,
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
      note: `Every exercise has been done twice, the most allowed, and energy is still ${energy}. We can never get tired, so the answer is <b>-1</b>.`,
      arrays: [{ label: 'drains (sorted)', values: [...drains], cls: Object.fromEntries(drains.map((_, i) => [i, 'bad'])) }],
      done: true,
      result: '-1',
      vars: { energy, count }
    });
    return frames;
  }
});
