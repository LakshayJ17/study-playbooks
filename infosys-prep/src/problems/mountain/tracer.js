TRACE.register('mountain', {
  inputs: [
    { id: 'numbers', label: 'numbers (the row)', value: '1 2 3 4 5' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'Numbers');
    const n = numbers.length;
    T.check(n <= 12, 'Use 12 numbers or fewer so the steps stay readable.');

    const pattern = T.range(n).map(i => Math.min(i, n - 1 - i));   // 0 1 2 ... up to the middle, then back down
    const starts = [];
    const count = {};
    const frames = [];

    frames.push({
      note: `The row is ${numbers.join(' ')}. We want the fewest changes that make it a mountain (up by exactly 1 from each end to the middle). Every mountain of ${n} numbers is a start number plus the same pattern: ${pattern.join(' ')}. The code makes the pattern with min(i, n &minus; 1 &minus; i): count from the left, count from the right, take the smaller.`,
      arrays: [
        { label: 'numbers', values: [...numbers] },
        { label: 'pattern', values: [...pattern] }
      ],
      vars: {}
    });

    for (let i = 0; i < n; i++) {
      const start = numbers[i] - pattern[i];
      starts.push(start);
      count[start] = (count[start] || 0) + 1;
      frames.push({
        note: `Position ${i}: the number is ${numbers[i]}. It is ${i} step${i === 1 ? '' : 's'} from the left end and ${n - 1 - i} from the right, so the pattern here is the smaller, ${pattern[i]}. This number fits only the mountain whose start = ${numbers[i]} &minus; ${pattern[i]} = <b>${start}</b>. So count[${start}] goes up to ${count[start]}.`,
        arrays: [
          { label: 'numbers', values: [...numbers], cls: { [i]: 'cur' }, ptrs: { [i]: 'i' } },
          { label: 'pattern', values: [...pattern], cls: { [i]: 'cur' } },
          { label: 'start (number − pattern)', values: [...starts], cls: { [i]: 'cur' } }
        ],
        vars: Object.fromEntries(Object.entries(count).map(([start, fits]) => ['count[' + start + ']', fits]))
      });
    }

    let bestStart = null, keep = 0;
    for (const [start, fits] of Object.entries(count)) if (fits > keep) { keep = fits; bestStart = Number(start); }
    const cls = {};
    starts.forEach((start, i) => { cls[i] = start === bestStart ? 'ok' : 'bad'; });
    const mountain = pattern.map(step => bestStart + step);

    frames.push({
      note: `Start ${bestStart} is the most common: it appears ${keep} time${keep === 1 ? '' : 's'}, so keep = ${keep}. The green numbers already fit the mountain that starts at ${bestStart} (bottom row), so they stay. The red ones must change to the value below them.`,
      arrays: [
        { label: 'numbers', values: [...numbers], cls },
        { label: 'start', values: [...starts], cls },
        { label: `mountain with start ${bestStart}`, values: mountain, cls }
      ],
      vars: { start: bestStart, keep, 'n - keep': n - keep }
    });

    frames.push({
      note: `We keep ${keep} number${keep === 1 ? '' : 's'} and change the other ${n - keep}. Answer: n &minus; keep = ${n} &minus; ${keep} = <b>${n - keep}</b>.`,
      arrays: [{ label: 'the mountain we make', values: mountain, cls: Object.fromEntries(T.range(n).map(i => [i, 'ans'])) }],
      done: true,
      result: String(n - keep),
      vars: { 'n - keep': n - keep }
    });
    return frames;
  }
});
