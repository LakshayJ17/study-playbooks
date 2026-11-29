TRACE.register('linked-list', {
  inputs: [
    { id: 'vals', label: 'vals (values in the list)', value: '1 2 3' }
  ],
  run(inp, T) {
    const vals = T.ints(inp.vals, 'vals');
    T.check(vals.length <= 8, 'Use 8 values or fewer so the steps stay readable.');

    const n = vals.length;
    // next[k] = index of the node that node k points to, or -1 for null
    const next = T.range(n).map(k => (k + 1 < n ? k + 1 : -1));
    const flipped = {};
    const frames = [];
    const name = k => (k === -1 ? 'null' : String(vals[k]));
    const arrows = () => next.map(k => '→ ' + name(k));
    const rows = (prev, cur, nxt) => {
      const ptrs = {};
      if (prev !== -1) ptrs[prev] = 'prev';
      if (cur !== -1) ptrs[cur] = 'cur';
      if (nxt !== -1 && nxt !== undefined) ptrs[nxt] = 'nxt';
      const nodeCls = {};
      if (cur !== -1) nodeCls[cur] = 'cur';
      return [
        { label: 'node', values: [...vals], cls: nodeCls, ptrs },
        { label: 'next (where it points)', values: arrows(), cls: Object.assign({}, flipped), idx: false }
      ];
    };
    const readFrom = (start) => {
      const out = [];
      let k = start, guard = 0;
      while (k !== -1 && guard++ < 20) { out.push(vals[k]); k = next[k]; }
      return out.concat(['null']).join(' → ');
    };

    frames.push({
      note: `The list is ${readFrom(0)}. We start with prev = null (None in Python) and cur = head, the node holding ${vals[0]}. Our job is to turn every arrow around.`,
      arrays: rows(-1, 0),
      vars: { prev: 'null', cur: name(0) }
    });

    let prev = -1, cur = 0;
    while (cur !== -1) {
      const nxt = next[cur];
      frames.push({
        note: `<b>Save:</b> nxt = cur.next = ${name(nxt)}. We must remember it, because we are about to overwrite ${vals[cur]}'s arrow.`,
        arrays: rows(prev, cur, nxt),
        vars: { prev: name(prev), cur: name(cur), nxt: name(nxt) }
      });
      next[cur] = prev;
      flipped[cur] = 'ok';
      frames.push({
        note: `<b>Flip:</b> cur.next = prev, so ${vals[cur]} now points to ${name(prev)}. ${prev === -1 ? 'It will be the last node of the reversed list.' : 'The reversed part grows by one.'}`,
        arrays: rows(prev, cur, nxt),
        vars: { prev: name(prev), cur: name(cur), nxt: name(nxt) }
      });
      prev = cur;
      cur = nxt;
      frames.push({
        note: `<b>Step:</b> prev moves to ${name(prev)} and cur moves to ${name(cur)}.${cur === -1 ? ' cur is null, so the loop stops.' : ''}`,
        arrays: rows(prev, cur),
        vars: { prev: name(prev), cur: name(cur) }
      });
    }

    const order = readFrom(prev);
    const allAns = {};
    T.range(n).forEach(k => { allAns[k] = 'ans'; });
    frames.push({
      note: `Every arrow is turned. cur fell off the end, but prev is the old last node, ${vals[prev]}, so the code sets head = prev. Walking from head and printing each val gives <b>${order.replace(/ → null$/, '').split(' → ').join(' ')}</b>.`,
      arrays: [
        { label: 'node', values: [...vals], cls: allAns, ptrs: { [prev]: 'head' } },
        { label: 'next (where it points)', values: arrows(), cls: Object.assign({}, flipped), idx: false }
      ],
      vars: { head: name(prev), prev: name(prev), cur: 'null' },
      done: true,
      result: order.replace(/ → null$/, '').split(' → ').join(' ')
    });
    return frames;
  }
});
