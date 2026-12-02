TRACE.register('min-eating-speed', {
  inputs: [
    { id: 'pages', label: 'pages (pages in each chapter)', value: '11 6 15 4' },
    { id: 'hours', label: 'hours (the hours she has)', value: '8' }
  ],
  run(inp, T) {
    const pages = T.ints(inp.pages, 'Pages in each chapter');
    const hours = T.int(inp.hours, 'Hours she has');
    T.check(pages.length <= 10, 'Use 10 chapters or fewer so the steps stay readable.');
    T.check(pages.every(chapter => chapter >= 1), 'Every chapter needs at least 1 page.');
    T.check(pages.every(chapter => chapter <= 1000000000), 'Keep each chapter at 1,000,000,000 pages or fewer.');
    T.check(hours >= pages.length, `hours must be at least ${pages.length}, the number of chapters, because every chapter needs at least one hour.`);
    T.check(hours <= 1000000000, 'Keep hours at 1,000,000,000 or less.');

    const n = pages.length;
    const biggest = Math.max(...pages);
    const showSpeeds = biggest <= 16;      // draw the row of speeds only when it is short
    const frames = [];
    const hoursAt = speed => pages.map(chapter => Math.floor((chapter + speed - 1) / speed));
    let low = 1, high = biggest, answer = biggest;

    function speedRow(mid, final) {
      const values = T.range(biggest).map(i => i + 1);
      const cls = {}, ptrs = {};
      for (let speed = 1; speed <= biggest; speed++) {
        const i = speed - 1;
        if (final) cls[i] = speed < answer ? 'bad' : (speed === answer ? 'ans' : 'ok');
        else if (speed < low) cls[i] = 'bad';
        else if (speed > high) cls[i] = 'ok';
        else cls[i] = 'win';
      }
      if (!final && low <= high) { ptrs[low - 1] = 'low'; ptrs[high - 1] = low === high ? 'low' : 'high'; }
      if (mid != null) { cls[mid - 1] = 'cur'; ptrs[mid - 1] = 'mid'; }
      return { label: 'speeds (red: too slow, green: fits)', values, cls, ptrs, idx: false };
    }
    function arrays(mid, hoursEach, final) {
      const shown = [{ label: 'pages', values: [...pages] }];
      if (hoursEach) shown.push({ label: `hours for each chapter at speed ${mid}`, values: [...hoursEach] });
      if (showSpeeds) shown.push(speedRow(final ? null : mid, final));
      return shown;
    }

    frames.push({
      note: `The answer is somewhere from 1 to max(pages) = ${biggest} (the biggest chapter). At speed ${biggest} every chapter takes 1 hour, so ${n} hour${n === 1 ? '' : 's'} in total, and ${n} &le; ${hours}. So speed ${biggest} surely fits. Set low = 1, high = ${biggest}, answer = ${biggest}.`,
      arrays: arrays(null, null, false),
      vars: { low, high, answer, hours }
    });

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      const hoursEach = hoursAt(mid);
      const total = hoursEach.reduce((sum, value) => sum + value, 0);
      const sumText = n <= 6 ? `${hoursEach.join(' + ')} = ${total}` : `${total}`;
      let note = `Try mid = (${low} + ${high}) / 2 = ${mid} pages per hour. Each chapter takes its pages / ${mid}, rounded up. hours_needed adds them: total = ${sumText}. `;
      const before = arrays(mid, hoursEach, false);
      if (total <= hours) {
        note += `${total} &le; ${hours}, so speed ${mid} fits. Remember answer = ${mid}. A slower speed might fit too, so look left: high = ${mid - 1}.`;
        answer = mid;
        high = mid - 1;
      } else {
        note += `${total} is more than ${hours}, so speed ${mid} is too slow, and every slower speed is too slow as well. Look right: low = ${mid + 1}.`;
        low = mid + 1;
      }
      frames.push({ note, arrays: before, vars: { low, high, mid, total, hours, answer } });
    }

    frames.push({
      note: answer > 1
        ? `low (${low}) has passed high (${high}). Speed ${answer - 1} is too slow and speed ${answer} fits, so the smallest speed is ${answer}.`
        : `low (${low}) has passed high (${high}). Even speed 1 fits in ${hours} hours, so the answer is 1.`,
      arrays: arrays(answer, hoursAt(answer), true),
      vars: { answer, low, high },
      done: true,
      result: String(answer)
    });
    return frames;
  }
});
