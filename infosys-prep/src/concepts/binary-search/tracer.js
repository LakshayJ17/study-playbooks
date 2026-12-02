TRACE.register('binary-search', {
  inputs: [
    { id: 'nums', label: 'nums (sorted numbers, smallest first)', value: '2 5 8 12 16 23 38 56' },
    { id: 'target', label: 'target (find the first number at least this)', value: '16' },
    { id: 'number', label: 'number (find its integer square root)', value: '40' }
  ],
  run(inp, T) {
    const nums = T.ints(inp.nums, 'nums');
    const target = T.int(inp.target, 'target');
    const number = T.int(inp.number, 'number');
    T.check(nums.length <= 16, 'Use 16 numbers or fewer so the steps stay readable.');
    for (let i = 1; i < nums.length; i++) {
      T.check(nums[i - 1] <= nums[i], 'The numbers must be sorted from smallest to largest. Binary search needs sorted data.');
    }
    T.check(number >= 0 && number <= 1e12, 'Use a number from 0 to 10^12 here (the real code handles up to 10^18).');

    const n = nums.length;
    const frames = [];

    // ---------- part 1: first_at_least(nums, target) ----------
    let low = 0, high = n - 1, answer = n;

    const view = (extra) => {
      const c = {};
      for (let p = 0; p < n; p++) if (p < low || p > high) c[p] = 'dim';
      for (let p = low; p <= high; p++) c[p] = 'win';
      if (answer < n) c[answer] = 'ok';
      return Object.assign(c, extra || {});
    };
    const ptrsOf = (mid) => {
      const p = {};
      if (low <= high) { p[low] = 'low'; p[high] = (p[high] ? p[high] + ' ' : '') + 'high'; }
      if (mid !== undefined) p[mid] = (p[mid] ? p[mid] + ' ' : '') + 'mid';
      return p;
    };

    frames.push({
      note: `<b>Part 1: first_at_least</b> (Java: firstAtLeast). We want the first position whose number is at least target = ${target}. Any position (teal) might hold it, so low = 0 and high = ${n - 1}. answer = ${n} (that is n) means "not found yet".`,
      arrays: [{ label: 'nums', values: [...nums], cls: view(), ptrs: ptrsOf() }],
      vars: { low, high, answer }
    });

    let checks = 0;
    while (low <= high) {
      checks++;
      const mid = low + Math.floor((high - low) / 2);
      frames.push({
        note: `Check ${checks}: mid = ${low} + (${high} − ${low}) / 2 = ${mid}${(high - low) % 2 ? ' (whole-number division drops the .5)' : ''}. Position ${mid} shows ${nums[mid]}. Is ${nums[mid]} at least ${target}?`,
        arrays: [{ label: 'nums', values: [...nums], cls: view({ [mid]: 'cur' }), ptrs: ptrsOf(mid) }],
        vars: { low, high, mid, answer }
      });
      if (nums[mid] >= target) {
        answer = mid;
        high = mid - 1;
        frames.push({
          note: `Yes. Position ${mid} could be the answer, so we save answer = ${mid}. An earlier position might also work, so we drop mid and everything to its right: high = mid − 1 = ${high}.`,
          arrays: [{ label: 'nums', values: [...nums], cls: view(), ptrs: ptrsOf() }],
          vars: { low, high, mid, answer }
        });
      } else {
        low = mid + 1;
        frames.push({
          note: `No, ${nums[mid]} is smaller than ${target}. Every number to its left is even smaller, so we drop position ${mid} and everything to its left: low = mid + 1 = ${low}.`,
          arrays: [{ label: 'nums', values: [...nums], cls: view(), ptrs: ptrsOf() }],
          vars: { low, high, mid, answer }
        });
      }
    }
    const first = answer;
    const dimAll = Object.fromEntries(nums.map((_, p) => [p, 'dim']));
    frames.push({
      note: first < n
        ? `low (${low}) passed high (${high}), so nothing is left to search. The first number at least ${target} is ${nums[first]}, at position <b>${first}</b>. The code prints ${first}. It took ${checks} check${checks === 1 ? '' : 's'} for ${n} numbers.`
        : `low passed high, and no number was at least ${target}. answer is still ${n} (that is n): the target would go after the last number. The code prints ${n}.`,
      arrays: [{ label: 'nums', values: [...nums], cls: first < n ? Object.assign({}, dimAll, { [first]: 'ans' }) : dimAll }],
      vars: { low, high, answer }
    });

    // ---------- part 2: int_sqrt(number), binary search on the answer ----------
    low = 0; high = Math.min(number, 1e9); answer = 0;
    const rows = [];
    const table = (curRow) => ({
      title: 'int_sqrt: one row per guess',
      colLabels: ['low', 'high', 'mid (guess)', 'mid × mid', 'at most number?'],
      rowLabels: rows.map((_, r) => String(r + 1)),
      cells: rows.map(r => [...r]),
      cls: curRow === undefined ? {} : { [curRow + ',2']: 'cur', [curRow + ',4']: 'cur' }
    });
    frames.push({
      note: `<b>Part 2: int_sqrt</b> (Java: intSqrt). Now there is no array: we binary search on the answer itself. We want the largest guess mid with mid × mid ≤ number = ${number}. Start with low = 0, high = min(number, 10^9) = ${high}, answer = 0.`,
      table: table(),
      vars: { number, low, high, answer }
    });
    let row = 0;
    while (low <= high) {
      const mid = low + Math.floor((high - low) / 2);
      const square = mid * mid;
      const yes = square <= number;
      const cells = [low, high, mid, square, yes ? 'yes' : 'no'];
      let note;
      if (yes) {
        answer = mid; low = mid + 1;
        note = `Guess mid = ${mid}: ${mid} × ${mid} = ${square} ≤ ${number}, <b>yes</b>. ${mid} works, so we save answer = ${mid} and look for a bigger one: low = ${low}.`;
      } else {
        high = mid - 1;
        note = `Guess mid = ${mid}: ${mid} × ${mid} = ${square} &gt; ${number}, <b>no</b>. ${mid} is too big, and so is every guess above it: high = ${high}.`;
      }
      rows.push(cells);
      frames.push({ note, table: table(row), vars: { number, low, high, mid, answer } });
      row++;
    }
    frames.push({
      note: `low (${low}) passed high (${high}), so we stop. The integer square root of ${number} is <b>${answer}</b>: ${answer} × ${answer} = ${answer * answer} ≤ ${number}, but ${answer + 1} × ${answer + 1} = ${(answer + 1) * (answer + 1)} &gt; ${number}. The code prints ${first} on the first line and ${answer} on the second.`,
      table: table(),
      vars: { number, low, high, answer },
      done: true,
      result: `${first}, ${answer}`
    });
    return frames;
  }
});
