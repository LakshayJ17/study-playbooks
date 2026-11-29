TRACE.register('heroes', {
  inputs: [
    { id: 'm', label: 'm (number of heroes)', value: '1' },
    { id: 'h', label: 'h (health of each hero)', value: '4' },
    { id: 'v', label: 'villains (healths, in order)', value: '1 2 3 1 3' }
  ],
  run(inp, T) {
    const m = T.int(inp.m, 'm');
    const h = T.int(inp.h, 'h');
    const v = T.ints(inp.v, 'villains');
    T.check(m >= 1 && m <= 10, 'Use between 1 and 10 heroes.');
    T.check(h >= 1, 'Hero health must be at least 1.');
    T.check(v.length <= 10, 'Use 10 villains or fewer so the steps stay readable.');
    T.check(v.every(x => x >= 1), 'Every villain needs health of at least 1.');

    const heroTotal = m * h;   // hero_total in the code
    const frames = [];
    let remaining = v.reduce((a, b) => a + b, 0);
    frames.push({
      note: `The heroes share a health pool <code>hero_total</code> (Java: <code>heroTotal</code>) = m &times; h = ${m} &times; ${h} = <b>${heroTotal}</b>. All villains together have <code>remaining</code> = ${remaining}. In every fight both sides lose the same amount, so the heroes win only if <code>remaining</code> is at most ${heroTotal}.`,
      arrays: [{ label: 'villains', values: [...v] }],
      vars: { hero_total: heroTotal, remaining, removed: 0 }
    });

    let removed = 0;
    while (remaining > heroTotal) {
      const cls = {};
      for (let j = 0; j < removed; j++) cls[j] = 'dim';
      cls[removed] = 'bad';
      remaining -= v[removed];
      removed++;
      frames.push({
        note: `<code>remaining</code> = ${remaining + v[removed - 1]} is more than ${heroTotal}, so remove the front villain, <code>villains[${removed - 1}]</code> = ${v[removed - 1]}. Now <code>remaining</code> = ${remaining} and <code>removed</code> = ${removed}.`,
        arrays: [{ label: 'villains', values: [...v], cls }],
        vars: { hero_total: heroTotal, remaining, removed }
      });
    }

    const keepCls = {};
    for (let j = 0; j < removed; j++) keepCls[j] = 'dim';
    for (let j = removed; j < v.length; j++) keepCls[j] = 'win';
    frames.push({
      note: `<code>remaining</code> = ${remaining} &le; ${heroTotal}, so the loop stops and the code prints <code>removed</code> = ${removed}. The next steps only check this by playing the fights for real; the code does not do this part.`,
      arrays: [{ label: 'villains', values: [...v], cls: keepCls }],
      vars: { hero_total: heroTotal, remaining, removed }
    });

    // real fight simulation on the remaining villains, as proof
    const left = v.slice(removed);
    const vh = [...left];
    let heroesLeft = m, hp = h, idx = 0, fights = 0;
    while (idx < vh.length && heroesLeft > 0 && fights < 40) {
      fights++;
      const before = `hero ${hp} vs villain ${vh[idx]}`;
      const cls = {};
      for (let j = 0; j < idx; j++) cls[j] = 'dim';
      cls[idx] = 'cur';
      let what;
      if (hp > vh[idx]) { hp -= vh[idx]; vh[idx] = 0; what = `The villain dies. The hero keeps ${hp} health.`; idx++; }
      else if (hp < vh[idx]) { vh[idx] -= hp; heroesLeft--; what = `The hero dies. The villain keeps ${vh[idx]} health.`; hp = h; }
      else { vh[idx] = 0; heroesLeft--; what = 'Both die.'; idx++; hp = h; }
      frames.push({
        note: `Check, fight ${fights}: ${before}. ${what}`,
        arrays: [{ label: 'villain health (check)', values: [...vh], cls }],
        vars: { 'heroes left': heroesLeft, 'current hero health': heroesLeft > 0 ? hp : 0 }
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
