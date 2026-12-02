TRACE.register('jump-game', {
  inputs: [
    { id: 'maxJump', label: 'max_jump (the longest jump from each position)', value: '2 3 1 1 2 0 1' }
  ],
  run(inp, T) {
    const maxJump = T.ints(inp.maxJump, 'max_jump');
    T.check(maxJump.length <= 12, 'Use 12 positions or fewer so the steps stay readable.');
    T.check(maxJump.every(jump => jump >= 0), 'Jump lengths cannot be negative.');
    const n = maxJump.length;
    const frames = [];
    let jumps = 0, end = 0, far = 0, start = 0;   // start..end = positions first reached with `jumps` jumps

    function look(i) {
      const cls = {};
      for (let j = start; j <= Math.min(end, n - 1); j++) cls[j] = 'win';
      for (let j = end + 1; j <= Math.min(far, n - 1); j++) cls[j] = 'cmp';
      if (i != null) cls[i] = 'cur';
      const ptrs = {};
      if (i != null) ptrs[i] = 'i';
      return { label: 'max_jump', values: [...maxJump], cls, ptrs };
    }

    frames.push({
      note: `We start on position 0 with jumps = 0. <b>end</b> = 0 is the farthest position reachable with 0 jumps. <b>far</b> will collect the farthest position reachable with one jump more. Teal = positions reachable with exactly <b>jumps</b> jumps; outlined = positions one more jump can reach.`,
      arrays: [look(null)],
      vars: { n, jumps, end, far }
    });

    if (n === 1) {
      frames.push({ note: 'There is only one position, so we are already at the end. No jump is needed.', arrays: [look(null)], vars: { jumps }, done: true, result: '0' });
      return frames;
    }

    for (let i = 0; i < n - 1; i++) {
      const old = far;
      far = Math.max(far, i + maxJump[i]);
      frames.push({
        note: `Position ${i}: from here we can land as far as ${i} + ${maxJump[i]} = ${i + maxJump[i]}. ${far > old ? `That beats ${old}, so far becomes <b>${far}</b>.` : `far stays ${far}.`}`,
        arrays: [look(i)],
        vars: { i, 'max_jump[i]': maxJump[i], jumps, end, far }
      });
      if (i === end) {
        if (far <= i) {
          frames.push({
            note: `i = end = ${end}: we have looked at every position reachable with ${jumps} jump${jumps === 1 ? '' : 's'}, and none of them reaches past position ${i}. We are stuck, so print <b>-1</b>.`,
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
          note: `i has reached end, so every position reachable with ${jumps - 1} jump${jumps - 1 === 1 ? '' : 's'} has been looked at. Take one more jump: jumps = ${jumps}, and now end = far = <b>${end}</b>. Positions ${start} to ${Math.min(end, n - 1)} are reachable with ${jumps} jump${jumps === 1 ? '' : 's'}.`,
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
      note: `end = ${end} reaches the last position, ${n - 1}. The fewest jumps is <b>${jumps}</b>.`,
      arrays: [{ label: 'max_jump', values: [...maxJump], cls: fin }],
      vars: { jumps, end },
      done: true,
      result: String(jumps)
    });
    return frames;
  }
});
