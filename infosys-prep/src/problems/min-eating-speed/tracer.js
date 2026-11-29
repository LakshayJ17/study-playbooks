TRACE.register('min-eating-speed', {
  inputs: [
    { id: 'p', label: 'pages (pages in each chapter)', value: '11 6 15 4' },
    { id: 'H', label: 'H (hours before the exam)', value: '8' }
  ],
  run(inp, T) {
    const p = T.ints(inp.p, 'Pages in each chapter');
    const H = T.int(inp.H, 'Hours before the exam');
    T.check(p.length <= 10, 'Use 10 chapters or fewer so the steps stay readable.');
    T.check(p.every(x => x >= 1), 'Every chapter needs at least 1 page.');
    T.check(p.every(x => x <= 1000000000), 'Keep each chapter at 1,000,000,000 pages or fewer.');
    T.check(H >= p.length, `H must be at least ${p.length}, the number of chapters, because every chapter needs at least one hour.`);
    T.check(H <= 1000000000, 'Keep H at 1,000,000,000 or less.');

    const n = p.length;
    const biggest = Math.max(...p);
    const showSpeeds = biggest <= 16;      // draw the row of speeds only when it is short
    const frames = [];
    const hoursAt = k => p.map(x => Math.floor((x + k - 1) / k));
    let lo = 1, hi = biggest, ans = biggest;

    function speedRow(mid, final) {
      const values = T.range(biggest).map(i => i + 1);
      const c = {}, ptr = {};
      for (let s = 1; s <= biggest; s++) {
        const i = s - 1;
        if (final) c[i] = s < ans ? 'bad' : (s === ans ? 'ans' : 'ok');
        else if (s < lo) c[i] = 'bad';
        else if (s > hi) c[i] = 'ok';
        else c[i] = 'win';
      }
      if (!final && lo <= hi) { ptr[lo - 1] = 'lo'; ptr[hi - 1] = lo === hi ? 'lo' : 'hi'; }
      if (mid != null) { c[mid - 1] = 'cur'; ptr[mid - 1] = 'mid'; }
      return { label: 'speeds k (red: too slow, green: fits)', values, cls: c, ptrs: ptr, idx: false };
    }
    function arrays(mid, hrs, final) {
      const out = [{ label: 'pages', values: [...p] }];
      if (hrs) out.push({ label: `hours for each chapter at speed ${mid}`, values: [...hrs] });
      if (showSpeeds) out.push(speedRow(final ? null : mid, final));
      return out;
    }

    frames.push({
      note: `The answer is somewhere from 1 to max(pages) = ${biggest} (the biggest chapter). At speed ${biggest} every chapter takes 1 hour, so ${n} hour${n === 1 ? '' : 's'} in total, and ${n} &le; ${H}. So speed ${biggest} surely fits. Set lo = 1, hi = ${biggest}, ans = ${biggest}.`,
      arrays: arrays(null, null, false),
      vars: { lo, hi, ans, H }
    });

    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      const hrs = hoursAt(mid);
      const total = hrs.reduce((s, x) => s + x, 0);
      const sumText = n <= 6 ? `${hrs.join(' + ')} = ${total}` : `${total}`;
      let note = `Guess mid = (${lo} + ${hi}) / 2 = ${mid} pages per hour. Each chapter takes (p + ${mid} - 1) / ${mid} hours, that is p / ${mid} rounded up. hours_needed adds them: total = ${sumText}. `;
      const before = arrays(mid, hrs, false);
      if (total <= H) {
        note += `${total} &le; ${H}, so speed ${mid} fits. Save ans = ${mid}. A slower speed might fit too, so look left: hi = ${mid - 1}.`;
        ans = mid;
        hi = mid - 1;
      } else {
        note += `${total} is more than ${H}, so speed ${mid} is too slow, and every slower speed is too slow as well. Look right: lo = ${mid + 1}.`;
        lo = mid + 1;
      }
      frames.push({ note, arrays: before, vars: { lo, hi, mid, total, H, ans } });
    }

    frames.push({
      note: ans > 1
        ? `lo (${lo}) has passed hi (${hi}). Speed ${ans - 1} is too slow and speed ${ans} fits, so the smallest speed is ${ans}.`
        : `lo (${lo}) has passed hi (${hi}). Even speed 1 fits in ${H} hours, so the answer is 1.`,
      arrays: arrays(ans, hoursAt(ans), true),
      vars: { ans, lo, hi },
      done: true,
      result: String(ans)
    });
    return frames;
  }
});
