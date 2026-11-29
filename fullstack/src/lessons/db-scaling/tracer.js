TRACE.register('db-scaling', {
  inputs: [
    { id: 'nodes', label: 'Nodes on the ring (name:position, positions 0 to 99)', value: 'A:10 B:35 C:60 D:85' },
    { id: 'add', label: 'New node to add (name:position)', value: 'E:50' },
    { id: 'keys', label: 'Keys to place', value: 'anil tara isha kabir dev asha rahul neha' }
  ],
  run(inp, T) {
    // FNV-1a with a final mix; the same hash as the playground in the lesson
    const hash = s => {
      let h = 2166136261;
      for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
      h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
      return h >>> 0;
    };
    const parseNode = (tok, where) => {
      const m = /^([A-Za-z][A-Za-z0-9]{0,5}):(\d{1,2})$/.exec(tok);
      T.check(m, `"${tok}" in ${where} should look like A:10 (a short name, a colon, a position from 0 to 99).`);
      return { name: m[1], pos: Number(m[2]) };
    };
    const nodeToks = T.words(inp.nodes);
    T.check(nodeToks.length >= 1, 'Type at least one node, for example A:10 B:35.');
    T.check(nodeToks.length <= 8, 'Use 8 nodes or fewer so the ring stays readable.');
    const before = nodeToks.map(t => parseNode(t, 'the nodes box'));
    const addToks = T.words(inp.add);
    T.check(addToks.length === 1, 'Type exactly one new node, for example E:50.');
    const extra = parseNode(addToks[0], 'the new node box');
    const after = before.concat([extra]);
    T.check(new Set(after.map(n => n.name)).size === after.length, 'Every node needs a different name.');
    T.check(new Set(after.map(n => n.pos)).size === after.length, 'Two nodes cannot sit at the same position.');
    const keys = T.words(inp.keys);
    T.check(keys.length >= 1, 'Type at least one key, for example asha rahul.');
    T.check(keys.length <= 12, 'Use 12 keys or fewer so the steps stay readable.');
    T.check(new Set(keys).size === keys.length, 'Each key should appear only once.');

    const sortRing = list => list.slice().sort((a, b) => a.pos - b.pos);
    const ringA = sortRing(before), ringB = sortRing(after);
    const ownerOf = (ring, h) => ring.find(n => n.pos >= h) || ring[0];
    const ringArray = (ring, label, cls) => ({ label, idx: false, values: ring.map(n => n.pos), ptrs: Object.fromEntries(ring.map((n, i) => [i, n.name])), cls: cls || {} });
    const frames = [];

    frames.push({
      note: `The ring runs from 0 to 99. The nodes sit at ${ringA.map(n => `${n.name} = ${n.pos}`).join(', ')}. Rule: hash a key to a number from 0 to 99, then walk <b>clockwise</b> (upwards) to the first node at or after it. Past 99 you wrap round to the start.`,
      arrays: [ringArray(ringA, 'node positions on the ring, clockwise')]
    });

    const placed = [];
    const ownerBefore = {};
    for (const k of keys) {
      const h = hash(k) % 100;
      const o = ownerOf(ringA, h);
      const wrapped = !ringA.some(n => n.pos >= h);
      ownerBefore[k] = o.name;
      placed.push([k, h, o.name]);
      frames.push({
        note: wrapped
          ? `<b>${k}</b> hashes to ${h}. No node sits at ${h} or later, so we wrap past 99 to the first node: <b>${o.name}</b> at ${o.pos}.`
          : `<b>${k}</b> hashes to ${h}. Walking clockwise from ${h}, the first node is <b>${o.name}</b> at ${o.pos}, so ${k} lives on ${o.name}.`,
        arrays: [ringArray(ringA, 'node positions on the ring', { [ringA.indexOf(o)]: 'cur' })],
        table: { title: 'where each key lives', colLabels: ['key', 'hash', 'node'], cells: placed.map(r => r.slice()), cls: { [(placed.length - 1) + ',2']: 'cur' } }
      });
    }

    const countBy = (owners, ring) => ring.map(n => ({ k: n.name, v: keys.filter(k => owners[k] === n.name).length }));
    const loadA = countBy(ownerBefore, ringA);
    frames.push({
      note: `All ${keys.length} keys are placed. Keys per node: ${loadA.map(x => `${x.k} ${x.v}`).join(', ')}. Now node <b>${extra.name}</b> joins at ${extra.pos}.`,
      bars: { label: 'keys per node before', items: loadA.map(x => ({ k: x.k, v: x.v })) }
    });

    const idxNew = ringB.indexOf(extra);
    const prev = ringB[(idxNew - 1 + ringB.length) % ringB.length];
    const next = ringB[(idxNew + 1) % ringB.length];
    frames.push({
      note: ringB.length === 1
        ? `${extra.name} is the only node, so it owns the whole ring.`
        : `${extra.name} sits between ${prev.name} (${prev.pos}) and ${next.name} (${next.pos}). It takes over only the arc just behind it, after ${prev.pos} up to ${extra.pos}. Those keys used to walk on to ${next.name}. Every other key keeps its node.`,
      arrays: [ringArray(ringB, 'node positions after the join', { [idxNew]: 'win' })]
    });

    const ownerAfter = {};
    const rows = [];
    let moved = 0;
    keys.forEach((k, i) => {
      const h = placed[i][1];
      const o = ownerOf(ringB, h);
      ownerAfter[k] = o.name;
      const m = o.name !== ownerBefore[k];
      if (m) moved++;
      rows.push([k, h, ownerBefore[k], o.name, m ? 'moved' : 'stays']);
      const cls = {};
      rows.forEach((r, j) => { if (r[4] === 'moved') cls[j + ',4'] = 'bad'; });
      cls[i + ',3'] = 'cur';
      frames.push({
        note: m
          ? `<b>${k}</b> at ${h}: the first node clockwise is now <b>${o.name}</b>, not ${ownerBefore[k]}. This key moves.`
          : `<b>${k}</b> at ${h}: still ${o.name}. Nothing changed on its stretch of the ring.`,
        arrays: [ringArray(ringB, 'node positions after the join', { [ringB.indexOf(o)]: m ? 'win' : 'cur' })],
        table: { title: 'before and after the join', colLabels: ['key', 'hash', 'before', 'after', ''], cells: rows.map(r => r.slice()), cls },
        vars: { 'moved so far': moved }
      });
    });

    const nA = before.length, nB = after.length;
    const modMoved = keys.filter(k => hash(k) % nA !== hash(k) % nB).length;
    const loadB = countBy(ownerAfter, ringB);
    const fromWhom = [...new Set(keys.filter(k => ownerBefore[k] !== ownerAfter[k]).map(k => ownerBefore[k]))];
    frames.push({
      note: `With the ring, <b>${moved} of ${keys.length}</b> keys moved${moved ? `, all of them to ${extra.name}, taken from ${fromWhom.join(' and ')}` : ''}. With <code>hash % N</code> instead, going from ${nA} to ${nB} nodes would have moved <b>${modMoved} of ${keys.length}</b>. Notice the weakness too: ${extra.name} relieved only its clockwise neighbour. Virtual nodes fix that.`,
      bars: { label: 'keys per node after', items: loadB.map(x => ({ k: x.k, v: x.v, cls: x.k === extra.name ? 'win' : '' })) },
      vars: { 'moved (ring)': moved, 'moved (hash mod N)': modMoved },
      done: true, result: `${moved} of ${keys.length} moved`, resultLabel: 'Keys that moved'
    });
    return frames;
  }
});
