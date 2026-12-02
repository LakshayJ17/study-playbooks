TRACE.register('monster', {
  inputs: [
    { id: 'experience', label: 'experience (starting experience)', value: '100' },
    { id: 'powers', label: 'powers (of each monster)', value: '101 100 304' },
    { id: 'bonuses', label: 'bonuses (of each monster)', value: '100 1 524' }
  ],
  run(inp, T) {
    let experience = T.int(inp.experience, 'Starting experience');
    const powers = T.ints(inp.powers, 'Powers');
    const bonuses = T.ints(inp.bonuses, 'Bonuses');
    T.check(powers.length === bonuses.length, 'Give one bonus for every power (the two lists need the same length).');
    T.check(powers.length <= 12, 'Use 12 monsters or fewer so the steps stay readable.');
    T.check(bonuses.every(bonus => bonus >= 0), 'Bonuses should not be negative in this problem.');

    const frames = [];
    const order = T.range(powers.length).sort((one, other) => powers[one] - powers[other]);
    const sortedPowers = order.map(i => powers[i]);
    const sortedBonuses = order.map(i => bonuses[i]);
    const rows = cls => [
      { label: 'monsters: power', values: [...sortedPowers], cls: Object.assign({}, cls) },
      { label: 'monsters: bonus', values: [...sortedBonuses], cls: Object.assign({}, cls) }
    ];

    frames.push({
      note: 'These are the monsters as given. Fighting in this order could fail early, so first we sort them by power, weakest first. Each bonus travels with its own monster.',
      arrays: [
        { label: 'powers', values: [...powers] },
        { label: 'bonuses', values: [...bonuses] }
      ],
      vars: { experience, beaten: 0 }
    });

    const cls = {};
    frames.push({
      note: 'This is monsters: the (power, bonus) pairs sorted by power. Now we walk from left to right, one pair at a time.',
      arrays: rows({}),
      vars: { experience, beaten: 0 }
    });

    let beaten = 0;
    for (let i = 0; i < sortedPowers.length; i++) {
      const power = sortedPowers[i], bonus = sortedBonuses[i];
      if (experience < power) {
        const lost = Object.assign({}, cls);
        for (let j = i; j < sortedPowers.length; j++) lost[j] = 'bad';
        frames.push({
          note: `experience = ${experience} is less than power = ${power}. We cannot win this fight, so we stop (break). Every monster to the right is at least as strong, so they are out of reach too.`,
          arrays: rows(lost),
          vars: { experience, power, beaten }
        });
        break;
      }
      frames.push({
        note: `Next monster: power = ${power}. experience = ${experience} is at least ${power}, so we can win this fight.`,
        arrays: rows(Object.assign({}, cls, { [i]: 'cur' })),
        vars: { experience, power, beaten }
      });
      experience += bonus;
      beaten++;
      cls[i] = 'ok';
      frames.push({
        note: `Won. We add its bonus ${bonus}, so experience becomes ${experience}. beaten is now ${beaten}.`,
        arrays: rows(cls),
        vars: { experience, bonus, beaten }
      });
    }

    frames.push({
      note: `We beat ${beaten} monster${beaten === 1 ? '' : 's'}. That is the answer.`,
      done: true,
      result: String(beaten),
      vars: { experience, beaten }
    });
    return frames;
  }
});
