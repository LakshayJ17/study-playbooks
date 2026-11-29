TRACE.register('reverse-k-group', {
  inputs: [
    { id: 'vals', label: 'the n values (one node each)', value: '1 2 3 4 5 6 7 8' },
    { id: 'k', label: 'k (group size)', value: '3' }
  ],
  run(inp, T) {
    const vals = T.ints(inp.vals, 'Values');
    const k = T.int(inp.k, 'k');
    const n = vals.length;
    T.check(n <= 10, 'Use 10 values or fewer so the steps stay readable.');
    T.check(k >= 1 && k <= n, `k must be between 1 and ${n} (the number of values).`);
    T.check(new Set(vals).size === n, 'Use different values (no repeats), so each arrow clearly shows which node it points to.');

    // node ids 0..n-1 hold the values; id D is the dummy node in front
    const D = n;
    const next = T.range(n + 1).map(id => (id === D ? 0 : id + 1 < n ? id + 1 : -1));
    const order = [D].concat(T.range(n));            // memory order: the nodes never move
    const nm = id => (id === -1 ? 'null' : id === D ? 'dummy' : String(vals[id]));
    const pos = id => (id === D ? 0 : id + 1);
    const finished = new Set();
    let group = [];
    const frames = [];

    function readList() {
      const out = [];
      let c = next[D], guard = 0;
      while (c !== -1 && guard++ < 30) { out.push(vals[c]); c = next[c]; }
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
        { label: 'node', values: order.map(nm), cls: nodeCls, ptrs, idx: false },
        { label: 'next (where each node points)', values: order.map(id => '→ ' + nm(next[id])), cls: arrowCls, idx: false }
      ];
      if (showList) arrays.push({ label: 'the list, read from dummy', values: readList(), idx: false });
      return arrays;
    }

    frames.push({
      note: `The input is just numbers: ${vals.join(' ')}. We build the nodes ourselves: one node per number, each pointing to the next, and the last one to null. ` +
        `A dummy node <b>dummy</b> sits in front, so even the first group has a node before it. n = ${n} nodes make n // k = <b>${Math.floor(n / k)}</b> full group${Math.floor(n / k) === 1 ? '' : 's'} of ${k}` +
        (n % k ? `, with ${n % k} node${n % k === 1 ? '' : 's'} left over.` : ', with nothing left over.'),
      arrays: view([[D, 'before']], [], true),
      vars: { n, k, 'n // k': Math.floor(n / k), before: 'dummy' }
    });

    let before = D;
    for (let g = 0; g < Math.floor(n / k); g++) {
      const first = next[before];
      group = [];
      for (let c = first, s = 0; s < k; s++, c = next[c]) group.push(c);
      let prev = -1, cur = first;
      frames.push({
        note: `<b>Group ${g + 1}:</b> ${group.map(nm).join(', ')} (teal). before = ${nm(before)}, the node just in front of the group. first = ${nm(first)}; after the flip it will be the last node of the group. Start with prev = null and cur = first.`,
        arrays: view([[before, 'before'], [cur, 'cur']], []),
        vars: { before: nm(before), first: nm(first), prev: 'null', cur: nm(cur) }
      });
      for (let step = 0; step < k; step++) {
        const nxt = next[cur];
        frames.push({
          note: `<b>Save:</b> nxt = cur.next = ${nm(nxt)}. We must remember it, because we are about to change ${nm(cur)}'s arrow.`,
          arrays: view([[before, 'before'], [prev, 'prev'], [cur, 'cur'], [nxt, 'nxt']], []),
          vars: { before: nm(before), prev: nm(prev), cur: nm(cur), nxt: nm(nxt) }
        });
        next[cur] = prev;
        frames.push({
          note: `<b>Flip:</b> cur.next = prev, so ${nm(cur)} now points to ${nm(prev)}.` +
            (prev === -1 ? ' This is only for now: we will join it to the rest of the list when the group is done.' : ` The arrow between ${nm(prev)} and ${nm(cur)} is turned around.`),
          arrays: view([[before, 'before'], [prev, 'prev'], [cur, 'cur'], [nxt, 'nxt']], [cur]),
          vars: { before: nm(before), prev: nm(prev), cur: nm(cur), nxt: nm(nxt) }
        });
        prev = cur;
        cur = nxt;
        frames.push({
          note: `<b>Step:</b> prev moves to ${nm(prev)} and cur moves to ${nm(cur)}.` +
            (step === k - 1 ? ` That makes ${k} arrow${k === 1 ? '' : 's'} turned, so the group is reversed inside. prev (${nm(prev)}) is its new first node, and cur (${nm(cur)}) is the first node after it.` : ''),
          arrays: view([[before, 'before'], [prev, 'prev'], [cur, 'cur']], []),
          vars: { before: nm(before), prev: nm(prev), cur: nm(cur) }
        });
      }
      next[before] = prev;
      frames.push({
        note: `<b>Join the front:</b> before.next = prev, so ${nm(before)} now points to ${nm(prev)}, the new first node of the group.`,
        arrays: view([[before, 'before'], [first, 'first'], [prev, 'prev'], [cur, 'cur']], [before]),
        vars: { before: nm(before), first: nm(first), prev: nm(prev), cur: nm(cur) }
      });
      next[first] = cur;
      group.forEach(id => finished.add(id));
      group = [];
      frames.push({
        note: `<b>Join the back:</b> first.next = cur, so ${nm(first)} (now the last of the group) points to ${nm(cur)}. The group is done (green). before moves to ${nm(first)}, the node just in front of the next group.`,
        arrays: view([[first, 'before'], [cur, 'cur']], [first], true),
        vars: { before: nm(first), cur: nm(cur) }
      });
      before = first;
    }

    const left = n % k;
    if (left) {
      const rest = [];
      for (let c = next[before]; c !== -1; c = next[c]) rest.push(nm(c));
      frames.push({
        note: `Only ${left} node${left === 1 ? ' is' : 's are'} left (${rest.join(', ')}), fewer than k = ${k}. A short last group stays as it is, so we touch nothing.`,
        arrays: view([[before, 'before']], [], true),
        vars: { 'n % k': left, k }
      });
    }

    const result = readList();
    finished.clear();
    T.range(n).forEach(id => finished.add(id));
    frames.push({
      note: `Walk from dummy.next to the end and print each value: <b>${result.join(' ')}</b>. We never moved a value; we only changed arrows.`,
      arrays: view([], [], true),
      vars: { n, k },
      done: true,
      result: result.join(' ')
    });
    return frames;
  }
});
