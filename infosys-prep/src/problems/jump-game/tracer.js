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
      note: `There are ${n} positions, numbered 0 to ${n - 1}. Each number is the longest jump allowed from that position. We stand on position 0 and want the fewest jumps to reach position ${n - 1}. We start with jumps = 0. <b>end</b> = 0 is the end of the current stretch: the farthest position reachable with 0 jumps. <b>far</b> will collect the farthest position reachable with one jump more. Teal = positions reachable with exactly <b>jumps</b> jumps; outlined = positions one more jump can reach.`,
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
        note: `Position ${i} shows ${maxJump[i]}, so from here we can land as far as position ${i} + ${maxJump[i]} = ${i + maxJump[i]}. ${far > old ? `That is farther than ${old}, so far becomes <b>${far}</b>.` : `That is not farther than ${far}, so far stays ${far}.`}`,
        arrays: [look(i)],
        vars: { i, 'max_jump[i]': maxJump[i], jumps, end, far }
      });
      if (i === end) {
        if (far <= i) {
          frames.push({
            note: `Position ${i} is the end of the current stretch, so we have looked at every position reachable with ${jumps} jump${jumps === 1 ? '' : 's'}. None of them lands past position ${i} (far = ${far}). We are stuck, so we print <b>-1</b>.`,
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
          note: `Position ${i} is the end of the current stretch, so every position reachable with ${jumps - 1} jump${jumps - 1 === 1 ? '' : 's'} has been looked at. We take one more jump: jumps = ${jumps}, and the new stretch ends at far: end = <b>${end}</b>. Positions ${start} to ${Math.min(end, n - 1)} are reachable with ${jumps} jump${jumps === 1 ? '' : 's'}.`,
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
      note: `The stretch now ends at position ${end}, which includes the last position, ${n - 1}. So the fewest jumps is <b>${jumps}</b>.`,
      arrays: [{ label: 'max_jump', values: [...maxJump], cls: fin }],
      vars: { jumps, end },
      done: true,
      result: String(jumps)
    });
    return frames;
  }
});
