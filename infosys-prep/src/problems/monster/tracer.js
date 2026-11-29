TRACE.register('monster', {
  inputs: [
    { id: 'e', label: 'exp (starting experience)', value: '100' },
    { id: 'power', label: 'power (of each monster)', value: '101 100 304' },
    { id: 'bonus', label: 'bonus (of each monster)', value: '100 1 524' }
  ],
  run(inp, T) {
    let exp = T.int(inp.e, 'Starting experience');
    const power = T.ints(inp.power, 'Powers');
    const bonus = T.ints(inp.bonus, 'Bonuses');
    T.check(power.length === bonus.length, 'Give one bonus for every power (the two lists need the same length).');
    T.check(power.length <= 12, 'Use 12 monsters or fewer so the steps stay readable.');
    T.check(bonus.every(b => b >= 0), 'Bonuses should not be negative in this problem.');

    const frames = [];
    const order = T.range(power.length).sort((a, b) => power[a] - power[b]);
    const P = order.map(i => power[i]);
    const B = order.map(i => bonus[i]);

    frames.push({
      note: 'These are the monsters as given. Fighting in this order could fail early, so first we sort them by power, weakest first. Each bonus travels with its monster.',
      arrays: [
        { label: 'power', values: [...power] },
        { label: 'bonus', values: [...bonus] }
      ],
      vars: { exp, beaten: 0 }
    });

    const cls = {};
    frames.push({
      note: 'This is monsters: the (power, bonus) pairs sorted by power. Now we walk from left to right, one pair (p, b) at a time.',
      arrays: [
        { label: 'monsters: p (power)', values: [...P] },
        { label: 'monsters: b (bonus)', values: [...B] }
      ],
      vars: { exp, beaten: 0 }
    });

    let beaten = 0;
    for (let i = 0; i < P.length; i++) {
      const look = Object.assign({}, cls, { [i]: 'cur' });
      if (exp < P[i]) {
        const bad = Object.assign({}, cls);
        for (let k = i; k < P.length; k++) bad[k] = 'bad';
        frames.push({
          note: `exp = ${exp} is less than p = ${P[i]}. We lose this fight, so we stop (break). Every monster to the right is at least as strong, so they are out of reach too.`,
          arrays: [
            { label: 'monsters: p (power)', values: [...P], cls: bad },
            { label: 'monsters: b (bonus)', values: [...B], cls: bad }
          ],
          vars: { exp, beaten }
        });
        break;
      }
      frames.push({
        note: `Look at p = ${P[i]}. exp = ${exp} is at least ${P[i]}, so we can win this fight.`,
        arrays: [
          { label: 'monsters: p (power)', values: [...P], cls: look },
          { label: 'monsters: b (bonus)', values: [...B], cls: look }
        ],
        vars: { exp, beaten }
      });
      exp += B[i];
      beaten++;
      cls[i] = 'ok';
      frames.push({
        note: `Won. exp += b: we add the bonus ${B[i]}, so exp becomes ${exp}. beaten is now ${beaten}.`,
        arrays: [
          { label: 'monsters: p (power)', values: [...P], cls: Object.assign({}, cls) },
          { label: 'monsters: b (bonus)', values: [...B], cls: Object.assign({}, cls) }
        ],
        vars: { exp, beaten }
      });
    }

    frames.push({
      note: `We beat ${beaten} monster${beaten === 1 ? '' : 's'}. That is the answer.`,
      done: true,
      result: String(beaten),
      vars: { exp, beaten }
    });
    return frames;
  }
});
