TRACE.register('partition-equal-subset', {
  inputs: [
    { id: 'a', label: 'a (the numbers)', value: '3 1 4 2 2' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'a');
    T.check(a.every(x => x >= 1), 'Use positive numbers only.');
    T.check(a.length <= 8, 'Use 8 numbers or fewer so the steps stay readable.');
    const total = a.reduce((p, q) => p + q, 0);
    T.check(total <= 40, 'Keep the total at 40 or less so the table fits on screen.');

    const frames = [];
    if (total % 2 === 1) {
      frames.push({
        note: `total = ${total} is odd. Two equal parts would each be ${total} / 2, which is not a whole number, so the answer is No at once.`,
        arrays: [{ label: 'a', values: [...a] }],
        vars: { total },
        done: true,
        result: 'No'
      });
      return frames;
    }
    const target = total / 2;
    const dp = Array(target + 1).fill(false);
    dp[0] = true;
    const cols = T.range(target + 1).map(String);
    const show = () => dp.map(v => (v ? 'T' : 'F'));
    const how = {};                              // how[s] = a small text like "3 + 1" for the note
    how[0] = 'nothing';
    function table(cls) {
      return { title: 'dp[s] (T = some chosen numbers add up to s)', rowLabels: ['dp'], colLabels: cols, cells: [show()], cls: cls || {} };
    }

    frames.push({
      note: `total = ${total}, so each part must add up to target = ${target}. dp[s] says whether some of the numbers seen so far add up to exactly s. At the start we have seen nothing: only dp[0] = T (pick nothing).`,
      arrays: [{ label: 'a', values: [...a] }],
      table: table({ '0,0': 'ok' }),
      vars: { total, target }
    });

    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      const fresh = [];
      for (let s = target; s >= x; s--) {
        if (dp[s - x] && !dp[s]) {
          dp[s] = true;
          how[s] = how[s - x] === 'nothing' ? String(x) : how[s - x] + ' + ' + x;
          fresh.push(s);
        }
      }
      const cls = {};
      fresh.forEach(s => { cls['0,' + s] = 'ok'; cls['0,' + (s - x)] = cls['0,' + (s - x)] || 'cmp'; });
      const done = T.range(a.length).reduce((m, k) => (k < i ? Object.assign(m, { [k]: 'dim' }) : m), {});
      done[i] = 'cur';
      let note = `x = ${x}. Walk s from ${target} down to ${x}: wherever dp[s &minus; ${x}] is T, set dp[s] = T. `;
      note += fresh.length
        ? `New sums: ${fresh.map(s => `${s} (= ${how[s]})`).join(', ')}.`
        : 'No new sums appear.';
      if (x > target) note = `x = ${x} is bigger than target = ${target}, so it can never be inside the part that adds up to ${target}. Nothing changes.`;
      if (dp[target] && fresh.includes(target)) note += ` dp[${target}] is now T: we have found one part.`;
      frames.push({
        note,
        arrays: [{ label: 'a', values: [...a], cls: done, ptrs: { [i]: 'x' } }],
        table: table(cls),
        vars: { x, target, 'dp[target]': dp[target] }
      });
    }

    frames.push({
      note: dp[target]
        ? `dp[${target}] = T: ${how[target]} = ${target}. Those numbers form one part, and the rest also add up to ${total} &minus; ${target} = ${target}. Print Yes.`
        : `dp[${target}] = F: no group of the numbers adds up to ${target}. Print No.`,
      arrays: [{ label: 'a', values: [...a] }],
      table: table({ ['0,' + target]: dp[target] ? 'ans' : 'bad' }),
      vars: { 'dp[target]': dp[target] },
      done: true,
      result: dp[target] ? 'Yes' : 'No'
    });
    return frames;
  }
});
