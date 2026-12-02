TRACE.register('linked-list', {
  inputs: [
    { id: 'values', label: 'values (the values in the list, head first)', value: '1 2 3' }
  ],
  run(inp, T) {
    const values = T.ints(inp.values, 'values');
    T.check(values.length <= 8, 'Use 8 values or fewer so the steps stay readable.');

    const n = values.length;
    // pointsTo[p] = the position of the node that node p points to, or -1 for null
    const pointsTo = T.range(n).map(p => (p + 1 < n ? p + 1 : -1));
    const flipped = {};
    const frames = [];
    const name = p => (p === -1 ? 'null' : String(values[p]));
    const arrows = () => pointsTo.map(p => '→ ' + name(p));
    const rows = (previous, current, rest) => {
      const ptrs = {};
      if (previous !== -1) ptrs[previous] = 'previous';
      if (current !== -1) ptrs[current] = 'current';
      if (rest !== -1 && rest !== undefined) ptrs[rest] = 'rest';
      const nodeCls = {};
      if (current !== -1) nodeCls[current] = 'cur';
      return [
        { label: 'node', values: [...values], cls: nodeCls, ptrs },
        { label: 'next (where it points)', values: arrows(), cls: Object.assign({}, flipped), idx: false }
      ];
    };
    const readFrom = (start) => {
      const chain = [];
      let p = start, guard = 0;
      while (p !== -1 && guard++ < 20) { chain.push(values[p]); p = pointsTo[p]; }
      return chain.concat(['null']).join(' → ');
    };

    frames.push({
      note: `The list is ${readFrom(0)}. We start with previous = null (None in Python), because nothing is reversed yet, and current = head, the node holding ${values[0]}. Our job is to turn every arrow around.`,
      arrays: rows(-1, 0),
      vars: { previous: 'null', current: name(0) }
    });

    let previous = -1, current = 0;
    while (current !== -1) {
      const rest = pointsTo[current];
      frames.push({
        note: `<b>Save:</b> rest = current.next = ${name(rest)}. We must remember it, because we are about to overwrite ${values[current]}'s arrow.`,
        arrays: rows(previous, current, rest),
        vars: { previous: name(previous), current: name(current), rest: name(rest) }
      });
      pointsTo[current] = previous;
      flipped[current] = 'ok';
      frames.push({
        note: `<b>Flip:</b> current.next = previous, so ${values[current]} now points to ${name(previous)}. ${previous === -1 ? 'It will be the last node of the reversed list.' : 'The reversed part grows by one.'}`,
        arrays: rows(previous, current, rest),
        vars: { previous: name(previous), current: name(current), rest: name(rest) }
      });
      previous = current;
      current = rest;
      frames.push({
        note: `<b>Step:</b> previous moves to ${name(previous)} and current moves to ${name(current)}.${current === -1 ? ' current is null, so the loop stops.' : ''}`,
        arrays: rows(previous, current),
        vars: { previous: name(previous), current: name(current) }
      });
    }

    const printed = readFrom(previous).replace(/ → null$/, '').split(' → ').join(' ');
    const allAns = {};
    T.range(n).forEach(p => { allAns[p] = 'ans'; });
    frames.push({
      note: `Every arrow is turned. current fell off the end, but previous is the old last node, ${values[previous]}, so the code sets head = previous. Walking from head and printing each value gives <b>${printed}</b>.`,
      arrays: [
        { label: 'node', values: [...values], cls: allAns, ptrs: { [previous]: 'head' } },
        { label: 'next (where it points)', values: arrows(), cls: Object.assign({}, flipped), idx: false }
      ],
      vars: { head: name(previous), previous: name(previous), current: 'null' },
      done: true,
      result: printed
    });
    return frames;
  }
});
