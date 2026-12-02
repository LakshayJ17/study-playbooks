TRACE.register('heroes', {
  inputs: [
    { id: 'm', label: 'm (how many heroes)', value: '1' },
    { id: 'health', label: 'health (of each hero)', value: '4' },
    { id: 'villains', label: 'villains (their healths, front of the line first)', value: '1 2 3 1 3' }
  ],
  run(inp, T) {
    const m = T.int(inp.m, 'm');
    const health = T.int(inp.health, 'health');
    const villains = T.ints(inp.villains, 'villains');
    T.check(m >= 1 && m <= 10, 'Use between 1 and 10 heroes.');
    T.check(health >= 1, 'Hero health must be at least 1.');
    T.check(villains.length <= 10, 'Use 10 villains or fewer so the steps stay readable.');
    T.check(villains.every(villain => villain >= 1), 'Every villain needs health of at least 1.');

    const heroTotal = m * health;   // hero_total in the Python code
    const frames = [];
    let remaining = villains.reduce((total, villain) => total + villain, 0);
    frames.push({
      note: `There ${m === 1 ? 'is 1 hero' : 'are ' + m + ' heroes'}, each starting with health ${health}, so the heroes have ${m} &times; ${health} = <b>${heroTotal}</b> health in total (hero_total). The villains have <b>${remaining}</b> health in total (remaining). Every fight takes the same amount from both sides, so every villain can die only if remaining is at most ${heroTotal}.`,
      arrays: [{ label: 'villains', values: [...villains] }],
      vars: { hero_total: heroTotal, remaining, removed: 0 }
    });

    let removed = 0;
    while (remaining > heroTotal) {
      const cls = {};
      for (let j = 0; j < removed; j++) cls[j] = 'dim';
      cls[removed] = 'bad';
      remaining -= villains[removed];
      removed++;
      frames.push({
        note: `remaining = ${remaining + villains[removed - 1]} is more than ${heroTotal}, so we remove the front villain: position ${removed - 1} (health ${villains[removed - 1]}). Now remaining = ${remaining + villains[removed - 1]} &minus; ${villains[removed - 1]} = ${remaining} and removed = ${removed}.`,
        arrays: [{ label: 'villains', values: [...villains], cls }],
        vars: { hero_total: heroTotal, remaining, removed }
      });
    }

    const keepCls = {};
    for (let j = 0; j < removed; j++) keepCls[j] = 'dim';
    for (let j = removed; j < villains.length; j++) keepCls[j] = 'win';
    frames.push({
      note: `remaining = ${remaining} is at most ${heroTotal}, so the loop stops and the code prints removed = ${removed}. The next steps only check this by playing the fights for real; the code does not do this part.`,
      arrays: [{ label: 'villains', values: [...villains], cls: keepCls }],
      vars: { hero_total: heroTotal, remaining, removed }
    });

    // real fight simulation on the villains that are left, as proof
    const healthLeft = villains.slice(removed);
    let heroesLeft = m, heroHealth = health, i = 0, fights = 0;
    while (i < healthLeft.length && heroesLeft > 0 && fights < 40) {
      fights++;
      const before = `hero with ${heroHealth} against villain with ${healthLeft[i]}`;
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      let what;
      if (heroHealth > healthLeft[i]) { heroHealth -= healthLeft[i]; healthLeft[i] = 0; what = `The villain dies. The hero keeps ${heroHealth} health.`; i++; }
      else if (heroHealth < healthLeft[i]) { healthLeft[i] -= heroHealth; heroesLeft--; what = `The hero dies. The villain keeps ${healthLeft[i]} health.`; heroHealth = health; }
      else { healthLeft[i] = 0; heroesLeft--; what = 'Both die.'; i++; heroHealth = health; }
      frames.push({
        note: `Check, fight ${fights}: ${before}. ${what}`,
        arrays: [{ label: 'villain health (check)', values: [...healthLeft], cls }],
        vars: { 'heroes left': heroesLeft, 'current hero health': heroesLeft > 0 ? heroHealth : 0 }
      });
    }

    frames.push({
      note: `Every villain that is left is dead, so removing <b>${removed}</b> villain${removed === 1 ? '' : 's'} from the front is enough, and fewer would not be.`,
      done: true,
      result: String(removed),
      vars: { removed }
    });
    return frames;
  }
});
