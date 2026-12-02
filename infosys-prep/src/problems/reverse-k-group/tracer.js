TRACE.register('reverse-k-group', {
  inputs: [
    { id: 'values', label: 'values (one node each)', value: '1 2 3 4 5 6 7 8' },
    { id: 'k', label: 'k (the group size)', value: '3' }
  ],
  run(inp, T) {
    const values = T.ints(inp.values, 'Values');
    const k = T.int(inp.k, 'k');
    const n = values.length;
    T.check(n <= 10, 'Use 10 values or fewer so the steps stay readable.');
    T.check(k >= 1 && k <= n, `k must be between 1 and ${n} (the number of values).`);
    T.check(new Set(values).size === n, 'Use different values (no repeats), so each arrow clearly shows which node it points to.');

    // node ids 0..n-1 hold the values; id D is the dummy node in front
    const D = n;
    const next = T.range(n + 1).map(id => (id === D ? 0 : id + 1 < n ? id + 1 : -1));
    const order = [D].concat(T.range(n));            // memory order: the nodes never move
    const name = id => (id === -1 ? 'null' : id === D ? 'dummy' : String(values[id]));
    const pos = id => (id === D ? 0 : id + 1);
    const node = id => (id === -1 ? 'nothing (null)' : id === D ? 'dummy' : 'the node holding ' + values[id]);
    const finished = new Set();
    let group = [];
    const frames = [];

    function readList() {
      const out = [];
      let c = next[D], guard = 0;
      while (c !== -1 && guard++ < 30) { out.push(values[c]); c = next[c]; }
      return out;
    }
    function view(ptrList, changed, showList) {
      const ptrs = {};
      ptrList.forEach(([id, lab]) => { if (id !== -1 && ptrs[pos(id)] == null) ptrs[pos(id)] = lab; });
      const nodeCls = {};
      finished.forEach(id => { nodeCls[pos(id)] = 'ok'; });
      group.forEach(id => { nodeCls[pos(id)] = 'win'; });
      const arrowCls = {};
      (changed || []).forEach(id => { arrowCls[pos(id)] = 'cur'; });
      const arrays = [
        { label: 'node', values: order.map(name), cls: nodeCls, ptrs, idx: false },
        { label: 'next (where each node points)', values: order.map(id => '→ ' + name(next[id])), cls: arrowCls, idx: false }
      ];
      if (showList) arrays.push({ label: 'the list, read from dummy', values: readList(), idx: false });
      return arrays;
    }

    frames.push({
      note: `The input is just numbers: ${values.join(' ')}. We must reverse them in groups of k = ${k} by turning arrows around, never moving a number. We build the nodes ourselves: one node per number, each with an arrow to the next node, and the last arrow pointing to nothing (null). ` +
        `A spare node <b>dummy</b> sits in front, so even the first group has a node before it. n = ${n} nodes make n // k = <b>${Math.floor(n / k)}</b> full group${Math.floor(n / k) === 1 ? '' : 's'} of ${k}` +
        (n % k ? `, with ${n % k} node${n % k === 1 ? '' : 's'} left over.` : ', with nothing left over.'),
      arrays: view([[D, 'before']], [], true),
      vars: { n, k, 'n // k': Math.floor(n / k), before: 'dummy' }
    });

    let before = D;
    for (let g = 0; g < Math.floor(n / k); g++) {
      const first = next[before];
      group = [];
      for (let c = first, s = 0; s < k; s++, c = next[c]) group.push(c);
      let previous = -1, current = first;
      frames.push({
        note: `<b>Group ${g + 1}</b> holds ${group.map(name).join(', ')} (teal). before = ${node(before)}, the node just in front of the group. first = ${node(first)}: it starts the group now and will end up last, so we keep it. Start with previous = nothing (null) and current = first.`,
        arrays: view([[before, 'before'], [current, 'current']], []),
        vars: { before: name(before), first: name(first), previous: 'null', current: name(current) }
      });
      for (let step = 0; step < k; step++) {
        const nextNode = next[current];
        frames.push({
          note: `<b>Save:</b> next_node = current.next = ${node(nextNode)}. We must remember it, because we are about to change the arrow of ${node(current)}, and then nothing else would know where the rest of the list is.`,
          arrays: view([[before, 'before'], [previous, 'previous'], [current, 'current'], [nextNode, 'next_node']], []),
          vars: { before: name(before), previous: name(previous), current: name(current), next_node: name(nextNode) }
        });
        next[current] = previous;
        frames.push({
          note: `<b>Flip:</b> current.next = previous, so ${node(current)} now points to ${node(previous)}.` +
            (previous === -1 ? ' This is only for now: when the group is done, the join at the back will hook it to the rest of the list.' : ` The arrow between ${name(previous)} and ${name(current)} now points backwards.`),
          arrays: view([[before, 'before'], [previous, 'previous'], [current, 'current'], [nextNode, 'next_node']], [current]),
          vars: { before: name(before), previous: name(previous), current: name(current), next_node: name(nextNode) }
        });
        previous = current;
        current = nextNode;
        frames.push({
          note: `<b>Step:</b> previous moves to ${node(previous)} and current moves to ${node(current)}, ready to turn the next arrow.` +
            (step === k - 1 ? ` That makes ${k} arrow${k === 1 ? '' : 's'} turned, so the group is reversed inside. previous (${node(previous)}) is its new first node, and current (${node(current)}) is the first node after the group.` : ''),
          arrays: view([[before, 'before'], [previous, 'previous'], [current, 'current']], []),
          vars: { before: name(before), previous: name(previous), current: name(current) }
        });
      }
      next[before] = previous;
      frames.push({
        note: `<b>Join the front:</b> before.next = previous, so ${node(before)} now points to ${node(previous)}, the new first node of the group.`,
        arrays: view([[before, 'before'], [first, 'first'], [previous, 'previous'], [current, 'current']], [before]),
        vars: { before: name(before), first: name(first), previous: name(previous), current: name(current) }
      });
      next[first] = current;
      group.forEach(id => finished.add(id));
      group = [];
      frames.push({
        note: `<b>Join the back:</b> first.next = current, so ${node(first)} (now the last of the group) points to ${node(current)}. The group is done (green). before moves to ${node(first)}, which is now the node just in front of the next group.`,
        arrays: view([[first, 'before'], [current, 'current']], [first], true),
        vars: { before: name(first), current: name(current) }
      });
      before = first;
    }

    const left = n % k;
    if (left) {
      const rest = [];
      for (let c = next[before]; c !== -1; c = next[c]) rest.push(name(c));
      frames.push({
        note: `Only ${left} node${left === 1 ? ' is' : 's are'} left (holding ${rest.join(', ')}), fewer than k = ${k}. The question says a short last group stays as it is, so we touch nothing.`,
        arrays: view([[before, 'before']], [], true),
        vars: { 'n % k': left, k }
      });
    }

    const result = readList();
    finished.clear();
    T.range(n).forEach(id => finished.add(id));
    frames.push({
      note: `Walk from dummy.next along the arrows to the end and print each value: <b>${result.join(' ')}</b>. We never moved a number; we only changed arrows.`,
      arrays: view([], [], true),
      vars: { n, k },
      done: true,
      result: result.join(' ')
    });
    return frames;
  }
});
