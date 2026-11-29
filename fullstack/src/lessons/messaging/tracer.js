TRACE.register('messaging', {
  inputs: [
    { id: 'msgs', label: 'Messages in the order they are sent (key:event)', value: 'asha:login rahul:login priya:login asha:add-book rahul:add-mouse asha:pay priya:add-pen rahul:pay priya:pay' },
    { id: 'parts', label: 'Partitions in the topic', value: '3' },
    { id: 'before', label: 'Consumers in the group at the start', value: '2' },
    { id: 'after', label: 'Consumers after one more joins', value: '3' }
  ],
  run(inp, T) {
    const toks = T.words(inp.msgs);
    T.check(toks.length >= 1, 'Type some messages, for example asha:login rahul:login.');
    T.check(toks.length <= 12, 'Use 12 messages or fewer so the steps stay readable.');
    const msgs = toks.map(t => {
      const m = /^([A-Za-z0-9]{1,10}):([A-Za-z0-9-]{1,12})$/.exec(t);
      T.check(m, `"${t}" should look like asha:login (a key, a colon, an event name).`);
      return { key: m[1], ev: m[2] };
    });
    const P = T.int(inp.parts, 'The number of partitions');
    T.check(P >= 1 && P <= 6, 'Use from 1 to 6 partitions.');
    const m1 = T.int(inp.before, 'Consumers at the start');
    const m2 = T.int(inp.after, 'Consumers after the join');
    T.check(m1 >= 1 && m1 <= 6 && m2 >= 1 && m2 <= 6, 'Use from 1 to 6 consumers.');

    // FNV-1a with a final mix (Kafka itself uses a hash called murmur2; the idea is the same)
    const hash = s => {
      let h = 2166136261;
      for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
      h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
      return h >>> 0;
    };
    const logs = T.range(P).map(() => []);
    msgs.forEach(m => { m.p = hash(m.key) % P; });
    const width = Math.max(1, ...T.range(P).map(p => msgs.filter(m => m.p === p).length));
    const committed = T.range(P).map(() => 0);   // next offset the group will read, per partition
    let owner = [];                                // partition -> consumer index
    const done = T.range(P).map(() => new Set());
    const cname = c => 'C' + (c + 1);

    const table = (curCells) => {
      const cls = {};
      T.range(P).forEach(p => done[p].forEach(o => { cls[p + ',' + o] = 'ok'; }));
      (curCells || []).forEach(k => { cls[k] = 'cur'; });
      return {
        title: 'topic "cart-events": one row per partition, one column per offset',
        colLabels: T.range(width),
        rowLabels: T.range(P).map(p => owner.length ? `P${p} · ${owner[p] >= 0 ? cname(owner[p]) : 'idle'}` : `P${p}`),
        cells: T.range(P).map(p => T.range(width).map(o => (logs[p][o] ? `${logs[p][o].key}:${logs[p][o].ev}` : ''))),
        cls
      };
    };
    const offsetsVar = () => ({ 'committed offsets': T.range(P).map(p => `P${p}=${committed[p]}`).join(' ') });
    const frames = [];

    frames.push({
      note: `A topic with <b>${P} partition${P > 1 ? 's' : ''}</b>. Each partition is an append-only log: new messages go on the end and get the next <b>offset</b> (0, 1, 2 ...). The producer picks the partition from the message <b>key</b>: hash(key) % ${P}.`,
      table: table()
    });

    msgs.forEach(m => {
      const off = logs[m.p].length;
      logs[m.p].push(m);
      const sameKey = msgs.filter(x => x.key === m.key && logs[x.p].includes(x)).length === 2;
      frames.push({
        note: `Send <b>${m.key}:${m.ev}</b>. hash("${m.key}") % ${P} = ${m.p}, so it is appended to <b>P${m.p}</b> at offset ${off}.${sameKey ? ` Every "${m.key}" message lands in P${m.p}, so ${m.key}'s events stay in order.` : ''}`,
        table: table([m.p + ',' + off])
      });
    });

    const rangeAssign = m => {
      const out = [];
      let p = 0;
      for (let c = 0; c < m; c++) {
        const n = Math.floor(P / m) + (c < P % m ? 1 : 0);
        for (let k = 0; k < n; k++) out[p++] = c;
      }
      return out;
    };
    const stickyAssign = (prev, m) => {
      const base = Math.floor(P / m), extra = P % m;
      const held = T.range(m).map(c => T.range(P).filter(p => prev[p] === c));
      const order = T.range(m).sort((a, b) => held[b].length - held[a].length || a - b);
      const quota = [];
      order.forEach((c, k) => { quota[c] = base + (k < extra ? 1 : 0); });
      const out = T.range(P).map(() => -1);
      T.range(m).forEach(c => held[c].slice(0, quota[c]).forEach(p => { out[p] = c; }));
      T.range(P).filter(p => out[p] < 0).forEach(p => {
        out[p] = T.range(m).find(c => out.filter(o => o === c).length < quota[c]);
      });
      return out;
    };
    const describe = (own, m) => T.range(m).map(c => {
      const ps = T.range(P).filter(p => own[p] === c);
      return `${cname(c)}: ${ps.length ? ps.map(p => 'P' + p).join(', ') : 'nothing (idle)'}`;
    }).join('; ');

    owner = rangeAssign(m1);
    frames.push({
      note: `The consumer group "email-service" starts with <b>${m1} consumer${m1 > 1 ? 's' : ''}</b>. Each partition goes to exactly one consumer in the group: ${describe(owner, m1)}.${m1 > P ? ' A group cannot use more consumers than there are partitions: the extra ones sit idle.' : ''}`,
      table: table(),
      vars: offsetsVar()
    });

    const rr = {};
    const round = (m) => {
      const cur = [], said = [];
      for (let c = 0; c < m; c++) {
        const ps = T.range(P).filter(p => owner[p] === c);
        if (!ps.length) continue;
        const start = rr[c] || 0;
        for (let k = 0; k < ps.length; k++) {
          const p = ps[(start + k) % ps.length];
          if (committed[p] < logs[p].length) {
            const o = committed[p];
            done[p].add(o);
            committed[p] = o + 1;
            cur.push(p + ',' + o);
            said.push(`${cname(c)} reads P${p} offset ${o} (${logs[p][o].key}:${logs[p][o].ev}) and commits ${o + 1}`);
            rr[c] = (start + k + 1) % ps.length;
            break;
          }
        }
      }
      return { cur, said };
    };
    const left = () => T.range(P).some(p => committed[p] < logs[p].length);

    for (let r = 0; r < 2 && left(); r++) {
      const { cur, said } = round(m1);
      frames.push({ note: `Poll ${r + 1}: ${said.join('. ')}.`, table: table(cur), vars: offsetsVar() });
    }

    const prev = owner.slice();
    owner = stickyAssign(prev, m2);
    const movedParts = T.range(P).filter(p => prev[p] !== owner[p]);
    frames.push({
      note: m2 === m1
        ? 'Nobody joins or leaves, so the assignment stays the same.'
        : `The group changes to <b>${m2} consumer${m2 > 1 ? 's' : ''}</b>, which triggers a <b>rebalance</b>: reading pauses briefly and partitions are handed out again. New assignment: ${describe(owner, m2)}. ${movedParts.length ? `Only ${movedParts.map(p => 'P' + p).join(', ')} changed hands; a "sticky" assignor moves as few partitions as it can.` : 'No partition had to move.'} Each partition resumes from the group's <b>committed offset</b>, so nothing is skipped.`,
      table: table(),
      vars: offsetsVar()
    });

    let r = 3;
    while (left() && frames.length < 45) {
      const { cur, said } = round(m2);
      frames.push({ note: `Poll ${r}: ${said.join('. ')}.`, table: table(cur), vars: offsetsVar() });
      r++;
    }

    const last = frames[frames.length - 1];
    last.note += ` <br>Every message was processed. Within each partition the order was kept, and at any moment each partition had exactly one reader in the group.`;
    last.done = true;
    last.result = `${msgs.length} of ${msgs.length} processed`;
    last.resultLabel = 'Messages';
    return frames;
  }
});
