TRACE.register('caching-deep', {
  inputs: [
    { id: 'cap', label: 'Cache capacity (1 to 8)', value: '3' },
    { id: 'seq', label: 'Access sequence (keys separated by spaces)', value: 'A B C A B D A B E A' },
    { id: 'policy', label: 'Eviction policy (LRU, LFU or FIFO)', value: 'LRU' }
  ],
  run(inp, T) {
    const cap = T.int(inp.cap, 'Cache capacity');
    T.check(cap >= 1 && cap <= 8, 'Use a capacity from 1 to 8 so the cache fits on screen.');
    const seq = T.words(inp.seq);
    T.check(seq.length >= 1, 'The access sequence is empty. Type some keys, like: A B C A D.');
    T.check(seq.length <= 30, 'Use 30 accesses or fewer so the steps stay readable.');
    T.check(seq.every(k => k.length <= 8), 'Keep each key short (8 characters or fewer), like A or user42.');
    const policy = T.str(inp.policy).toUpperCase();
    T.check(['LRU', 'LFU', 'FIFO'].includes(policy), 'Type LRU, LFU or FIFO for the policy.');

    /* Simulate one policy. Every step records the cache with the next victim on the LEFT. */
    function simulate(pol) {
      let entries = [];            // {key, freq, last, born}
      let tick = 0;
      const steps = [];
      const victimOrder = () => {
        const e = entries.slice();
        if (pol === 'LRU') e.sort((a, b) => a.last - b.last);
        else if (pol === 'FIFO') e.sort((a, b) => a.born - b.born);
        else e.sort((a, b) => a.freq - b.freq || a.last - b.last);
        return e;
      };
      for (const key of seq) {
        tick++;
        const found = entries.find(e => e.key === key);
        let evicted = null;
        if (found) {
          found.freq++;
          found.last = tick;
        } else {
          if (entries.length >= cap) {
            evicted = victimOrder()[0];
            entries = entries.filter(e => e !== evicted);
          }
          entries.push({ key, freq: 1, last: tick, born: tick });
        }
        steps.push({ key, hit: !!found, evicted: evicted && { ...evicted }, view: victimOrder().map(e => ({ ...e })) });
      }
      return steps;
    }

    const steps = simulate(policy);
    const label = pol => (pol === 'LFU' ? e => `${e.key} ×${e.freq}` : e => e.key);
    const show = label(policy);
    const why = {
      LRU: 'least recently used key',
      FIFO: 'key that arrived first',
      LFU: 'least frequently used key (a tie goes to the least recently used)'
    }[policy];
    const frames = [];
    frames.push({
      note: `An empty cache with room for <b>${cap}</b> keys, using <b>${policy}</b>: when it is full, evict the ${why}. In the cache row, the key on the <b>left</b> is the one that would be evicted next.`,
      arrays: [{ label: 'Accesses', values: seq }, { label: 'Cache (left = evicted next)', values: [] }],
      vars: { hits: 0, misses: 0, evictions: 0 }
    });

    let hits = 0, misses = 0, evictions = 0;
    steps.forEach((s, i) => {
      if (s.hit) hits++; else misses++;
      if (s.evicted) evictions++;
      const seqCls = {};
      for (let j = 0; j < i; j++) seqCls[j] = steps[j].hit ? 'ok' : 'dim';
      seqCls[i] = 'cur';
      const pos = s.view.findIndex(e => e.key === s.key);
      let note;
      if (s.hit) {
        note = `Access <b>${s.key}</b>: it is in the cache, a <b>hit</b>. `;
        if (policy === 'LRU') note += `LRU moves ${s.key} to the right end: it is now the most recently used.`;
        else if (policy === 'FIFO') note += `FIFO does not reorder on a hit, so ${s.key} keeps its place in the arrival order.`;
        else note += `Its use count goes up to ${s.view[pos].freq}.`;
      } else if (s.evicted) {
        note = `Access <b>${s.key}</b>: not in the cache, a <b>miss</b>. Load it from the database. The cache is full, so ${policy} evicts <b>${s.evicted.key}</b>${policy === 'LFU' ? ` (used ${s.evicted.freq} time${s.evicted.freq === 1 ? '' : 's'})` : ''}, then adds ${s.key}.`;
      } else {
        note = `Access <b>${s.key}</b>: not in the cache, a <b>miss</b>. Load it from the database and add it; there was a free slot.`;
      }
      const arrays = [
        { label: 'Accesses', values: seq, cls: seqCls },
        { label: 'Cache (left = evicted next)', values: s.view.map(show), cls: { [pos]: s.hit ? 'ok' : 'cur' } }
      ];
      if (s.evicted) arrays.push({ label: 'Evicted', values: [s.evicted.key], cls: { 0: 'bad' }, idx: false });
      frames.push({
        note, arrays,
        vars: { hits, misses, evictions, 'hit ratio': `${Math.round(100 * hits / (i + 1))}%` }
      });
    });

    const others = ['LRU', 'LFU', 'FIFO'].filter(p => p !== policy)
      .map(p => `${p}: ${simulate(p).filter(s => s.hit).length} hits`).join(', ');
    frames.push({
      note: `Done. Hit ratio = hits ÷ accesses = ${hits} ÷ ${seq.length} = <b>${Math.round(100 * hits / seq.length)}%</b>. The same sequence with the other policies gives ${others}. Change the policy above and compare the steps.`,
      bars: {
        label: 'Hits per policy on this sequence', max: seq.length,
        items: ['LRU', 'LFU', 'FIFO'].map(p => {
          const h = simulate(p).filter(s => s.hit).length;
          return { k: p, v: h, show: `${h} of ${seq.length}`, cls: p === policy ? 'ans' : '' };
        })
      },
      vars: { hits, misses, evictions },
      done: true, result: `${hits} hits, ${misses} misses`, resultLabel: policy
    });
    return frames;
  }
});
