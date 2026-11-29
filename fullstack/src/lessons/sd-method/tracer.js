TRACE.register('sd-method', {
  inputs: [
    { id: 'dau', label: 'Daily active users', value: '10000000' },
    { id: 'reads', label: 'Reads per user per day', value: '20' },
    { id: 'peak', label: 'Peak factor (peak ÷ average)', value: '3' },
    { id: 'size', label: 'Size of one object, in KB', value: '500' },
    { id: 'writes', label: 'New objects per user per day', value: '0.1' }
  ],
  run(inp, T) {
    const dau = T.num(inp.dau, 'Daily active users');
    const reads = T.num(inp.reads, 'Reads per user per day');
    const peak = T.num(inp.peak, 'Peak factor');
    const size = T.num(inp.size, 'Size of one object');
    const writes = T.num(inp.writes, 'New objects per user per day');
    T.check(dau >= 1 && dau <= 1e10, 'Daily active users should be between 1 and 10,000,000,000.');
    T.check(reads >= 0 && reads <= 100000, 'Reads per user per day should be between 0 and 100,000.');
    T.check(peak >= 1 && peak <= 100, 'The peak factor should be between 1 and 100 (peak is at least the average).');
    T.check(size > 0 && size <= 1e7, 'The object size should be more than 0 KB and at most 10,000,000 KB.');
    T.check(writes >= 0 && writes <= 100000, 'New objects per user per day should be between 0 and 100,000.');

    const SEC = 86400;
    const n = x => {
      if (x >= 100) return Math.round(x).toLocaleString('en-US');
      if (x >= 1) return String(T.r(x, 1));
      return String(T.r(x, 3));
    };
    const words = x => (x >= 1e9 ? ` (${T.r(x / 1e9, 2)} billion)` : x >= 1e6 ? ` (${T.r(x / 1e6, 2)} million)` : '');
    const bytes = kb => {
      const units = ['KB', 'MB', 'GB', 'TB', 'PB', 'EB'];
      let v = kb, i = 0;
      while (v >= 1000 && i < units.length - 1) { v /= 1000; i++; }
      return `${T.r(v, v >= 100 ? 1 : 2)} ${units[i]}`;
    };
    const frames = [];
    const vars = {};

    frames.push({
      note: `Five inputs. Everything else is multiplication and division. We use <b>1 KB = 1,000 bytes</b> and <b>86,400 seconds in a day</b>; round numbers are fine in an interview, as long as you say them out loud.`,
      vars: { 'daily users': n(dau), 'reads per user': n(reads), 'peak factor': n(peak), 'object size': bytes(size), 'new objects per user': n(writes) }
    });

    const readsDay = dau * reads;
    vars['reads per day'] = n(readsDay);
    frames.push({
      note: `<b>Reads per day</b> = users × reads per user = ${n(dau)} × ${n(reads)} = <b>${n(readsDay)}</b>${words(readsDay)}.`,
      vars: { ...vars }
    });

    const avg = readsDay / SEC;
    vars['average read QPS'] = n(avg);
    frames.push({
      note: `<b>Average reads per second</b> (QPS, queries per second) = ${n(readsDay)} ÷ 86,400 = <b>${n(avg)}</b>. A handy shortcut: 1 million a day is about 12 a second.`,
      vars: { ...vars }
    });

    const pk = avg * peak;
    vars['peak read QPS'] = n(pk);
    frames.push({
      note: `<b>Peak reads per second</b> = average × peak factor = ${n(avg)} × ${n(peak)} = <b>${n(pk)}</b>. Design for the peak, not the average: the evening rush is when the system must not fall over.`,
      bars: { label: 'Reads per second', items: [{ k: 'average', v: T.r(avg, 1), show: n(avg) }, { k: 'peak', v: T.r(pk, 1), show: n(pk), cls: 'cur' }] },
      vars: { ...vars }
    });

    const writesDay = dau * writes;
    const wAvg = writesDay / SEC;
    const wPk = wAvg * peak;
    vars['new objects per day'] = n(writesDay);
    vars['peak write QPS'] = n(wPk);
    frames.push({
      note: `<b>Writes</b>: ${n(dau)} × ${n(writes)} = <b>${n(writesDay)}</b> new objects a day${words(writesDay)}, which is ${n(wAvg)} per second on average and <b>${n(wPk)}</b> at peak.`,
      bars: { label: 'Requests per second at peak', items: [{ k: 'reads', v: T.r(pk, 1), show: n(pk), cls: 'cur' }, { k: 'writes', v: T.r(wPk, 1), show: n(wPk) }] },
      vars: { ...vars }
    });

    const ratio = writesDay > 0 ? readsDay / writesDay : null;
    frames.push({
      note: ratio === null
        ? 'There are no writes at all, so this system is read-only: cache everything.'
        : `<b>Read to write ratio</b> = ${n(readsDay)} ÷ ${n(writesDay)} ≈ <b>${n(ratio)} : 1</b>. ${ratio >= 10 ? 'Read-heavy: caches, read replicas and precomputed results pay off.' : 'Write-heavy: think about write throughput, queues and partitioning early.'}`,
      vars: { ...vars, 'read : write': ratio === null ? 'no writes' : `${n(ratio)} : 1` }
    });

    const dayKB = writesDay * size;
    const yearKB = dayKB * 365;
    vars['storage per day'] = bytes(dayKB);
    vars['storage per year'] = bytes(yearKB);
    frames.push({
      note: `<b>New storage per day</b> = ${n(writesDay)} × ${bytes(size)} = <b>${bytes(dayKB)}</b>. Per year: × 365 = <b>${bytes(yearKB)}</b>. Over 5 years: <b>${bytes(yearKB * 5)}</b>. A database keeps extra copies (replicas), so multiply by the copy count for database storage; object storage handles its own copies.`,
      vars: { ...vars, '5 years': bytes(yearKB * 5) }
    });

    const bwKB = pk * size;
    const gbit = bwKB * 1000 * 8 / 1e9;
    const bits = gbit >= 1 ? `${T.r(gbit, 1)} Gbit/s` : `${T.r(gbit * 1000, 1)} Mbit/s`;
    frames.push({
      note: `<b>Peak outgoing bandwidth</b>, if every read downloads one object: ${n(pk)} × ${bytes(size)} = <b>${bytes(bwKB)} per second</b>, about <b>${bits}</b> (× 8 bits per byte). ${gbit >= 1 ? 'That much should come from a CDN, not from your own servers.' : 'Small enough for a few servers, though a CDN still makes it faster for far-away users.'}`,
      vars: { ...vars, 'peak bandwidth': `${bytes(bwKB)}/s` }
    });

    const cells = [
      ['Reads per day', n(readsDay)],
      ['Average read QPS', n(avg)],
      ['Peak read QPS', n(pk)],
      ['Peak write QPS', n(wPk)],
      ['Storage per day', bytes(dayKB)],
      ['Storage per year', bytes(yearKB)],
      ['Peak bandwidth', `${bytes(bwKB)}/s ≈ ${bits}`]
    ];
    frames.push({
      note: 'The summary to write on the whiteboard. Now <b>use</b> the numbers: each one should change a design decision (cache or not, CDN or not, one database or many).',
      table: { title: 'Back-of-the-envelope estimate', colLabels: ['Estimate', 'Value'], cells, cls: { '2,1': 'ans' } },
      done: true, result: `about ${n(pk)} reads/s at peak`, resultLabel: 'Design for'
    });
    return frames;
  }
});
