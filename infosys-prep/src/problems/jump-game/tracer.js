TRACE.register('jump-game', {
  inputs: [
    { id: 'a', label: 'a (longest jump from each place)', value: '2 3 1 1 2 0 1' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'a');
    T.check(a.length <= 12, 'Use 12 places or fewer so the steps stay readable.');
    T.check(a.every(x => x >= 0), 'Jump lengths cannot be negative.');
    const n = a.length;
    const frames = [];
    let jumps = 0, end = 0, far = 0, start = 0;   // start..end = places first reached with `jumps` jumps

    function look(i) {
      const cls = {};
      for (let j = start; j <= Math.min(end, n - 1); j++) cls[j] = 'win';
      for (let j = end + 1; j <= Math.min(far, n - 1); j++) cls[j] = 'cmp';
      if (i != null) cls[i] = 'cur';
      const ptrs = {};
      if (i != null) ptrs[i] = 'i';
      return { label: 'a', values: [...a], cls, ptrs };
    }

    frames.push({
      note: `We start on place 0 with <code>jumps</code> = 0. <code>end</code> = 0 is the farthest place reachable with 0 jumps. <code>far</code> will collect the farthest place reachable with one jump more. Teal = places reachable with exactly <code>jumps</code> jumps; outlined = places one more jump can reach.`,
      arrays: [look(null)],
      vars: { n, jumps, end, far }
    });

    if (n === 1) {
      frames.push({ note: 'There is only one place, so we are already at the end. No jump is needed.', arrays: [look(null)], vars: { jumps }, done: true, result: '0' });
      return frames;
    }

    for (let i = 0; i < n - 1; i++) {
      const old = far;
      far = Math.max(far, i + a[i]);
      frames.push({
        note: `Place ${i}: from here we can land as far as ${i} + ${a[i]} = ${i + a[i]}. ${far > old ? `That beats ${old}, so <code>far</code> becomes <b>${far}</b>.` : `<code>far</code> stays ${far}.`}`,
        arrays: [look(i)],
        vars: { i, 'a[i]': a[i], jumps, end, far }
      });
      if (i === end) {
        if (far <= i) {
          frames.push({
            note: `<code>i</code> = <code>end</code> = ${end}: we have looked at every place reachable with ${jumps} jump${jumps === 1 ? '' : 's'}, and none of them reaches past place ${i}. We are stuck, so print <b>-1</b>.`,
            arrays: [look(i)],
            vars: { i, jumps, end, far },
            done: true,
            result: '-1'
          });
          return frames;
        }
        jumps++;
        start = end + 1;
        end = far;
        frames.push({
          note: `<code>i</code> has reached <code>end</code>, so every place reachable with ${jumps - 1} jump${jumps - 1 === 1 ? '' : 's'} has been looked at. Take one more jump: <code>jumps</code> = ${jumps}, and now <code>end</code> = <code>far</code> = <b>${end}</b>. Places ${start} to ${Math.min(end, n - 1)} are reachable with ${jumps} jump${jumps === 1 ? '' : 's'}.`,
          arrays: [look(i)],
          vars: { i, jumps, end, far }
        });
        if (end >= n - 1) break;
      }
    }

    const fin = {};
    for (let j = 0; j < n; j++) fin[j] = 'dim';
    fin[n - 1] = 'ans';
    frames.push({
      note: `<code>end</code> = ${end} reaches the last place, ${n - 1}. The fewest jumps is <b>${jumps}</b>.`,
      arrays: [{ label: 'a', values: [...a], cls: fin }],
      vars: { jumps, end },
      done: true,
      result: String(jumps)
    });
    return frames;
  }
});
