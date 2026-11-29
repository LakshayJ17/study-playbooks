TRACE.register('longest-unique-substring', {
  inputs: [
    { id: 's', label: 's (letters, no spaces)', value: 'programming' }
  ],
  run(inp, T) {
    const s = T.str(inp.s);
    T.check(s.length >= 1, 'Type at least one letter.');
    T.check(!/\s/.test(s), 'Type the letters without spaces.');
    T.check(s.length <= 16, 'Use 16 letters or fewer so the steps stay readable.');

    const ch = s.split('');
    const n = ch.length;
    const letters = [...new Set(ch)];          // columns of the count table, in first-seen order
    const count = {};
    letters.forEach(c => { count[c] = 0; });
    const frames = [];
    let L = 0, best = 0, bestL = 0, bestR = -1;

    function cells(Lx, Rx, extra) {
      const c = {};
      for (let k = 0; k < Lx; k++) c[k] = 'dim';
      for (let k = Lx; k <= Rx; k++) c[k] = 'win';
      return Object.assign(c, extra || {});
    }
    function ptrs(Lx, Rx) {
      if (Lx > Rx) return { [Rx]: 'right' };
      if (Lx === Rx) return { [Lx]: 'left right' };
      return { [Lx]: 'left', [Rx]: 'right' };
    }
    function table(hl) {             // hl: { letter: cls }
      const cls = {};
      for (const [x, c] of Object.entries(hl || {})) cls['0,' + letters.indexOf(x)] = c;
      return { title: 'count (each letter inside the window)', rowLabels: ['count'], colLabels: [...letters], cells: [letters.map(c => count[c])], cls };
    }
    const piece = (Lx, Rx) => '"' + s.slice(Lx, Rx + 1) + '"';

    frames.push({
      note: `The window s[left .. right] starts empty and every count is 0. right moves one letter at a time. If a letter ends up in the window twice, left moves forward to let letters go.`,
      arrays: [{ label: 's', values: [...ch] }],
      table: table(),
      vars: { left: 0, best: 0 }
    });

    for (let R = 0; R < n; R++) {
      const c = ch[R];
      count[c]++;
      if (count[c] === 1) {
        const len = R - L + 1;
        const better = len > best;
        if (better) { best = len; bestL = L; bestR = R; }
        frames.push({
          note: `right moves to place ${R}: ch = "${c}" comes in. count["${c}"] is 1, so there is no repeat` + (R > 0 && s.lastIndexOf(c, R - 1) >= 0 ? ` (the earlier "${c}" already left the window).` : '.') + ` The window ${piece(L, R)} has length ${len}.` +
            (better ? ` That is the longest so far: best = ${best}.` : ` Not longer than best = ${best}.`),
          arrays: [{ label: 's', values: [...ch], cls: cells(L, R, { [R]: better ? 'ok' : 'cur' }), ptrs: ptrs(L, R) }],
          table: table({ [c]: 'cur' }),
          vars: { left: L, right: R, 'right - left + 1': len, best }
        });
        continue;
      }
      frames.push({
        note: `right moves to place ${R}: ch = "${c}" comes in. Now "${c}" is in the window <b>twice</b> (count["${c}"] = 2). The window is broken, so we shrink from the left.`,
        arrays: [{ label: 's', values: [...ch], cls: cells(L, R, { [R]: 'bad' }), ptrs: ptrs(L, R) }],
        table: table({ [c]: 'bad' }),
        vars: { left: L, right: R, best }
      });
      while (count[c] > 1) {
        const out = ch[L];
        count[out]--;
        L++;
        let note = `s[left] = "${out}" leaves (count["${out}"] goes down by 1), and left moves to place ${L}.`;
        if (count[c] > 1) note += ` count["${c}"] is still 2, so we shrink again.`;
        else {
          const len = R - L + 1;
          const better = len > best;
          if (better) { best = len; bestL = L; bestR = R; }
          note += ` The old "${c}" is gone, so the window ${piece(L, R)} has no repeats. Its length is ${len}.` +
            (better ? ` That is the longest so far: best = ${best}.` : ` Not longer than best = ${best}.`);
        }
        frames.push({
          note,
          arrays: [{ label: 's', values: [...ch], cls: cells(L, R, { [L - 1]: 'bad' }), ptrs: ptrs(L, R) }],
          table: table(Object.assign({ [out]: 'cur' }, { [c]: count[c] > 1 ? 'bad' : 'ok' })),
          vars: count[c] > 1 ? { left: L, right: R, best } : { left: L, right: R, 'right - left + 1': R - L + 1, best }
        });
      }
    }

    const fin = {};
    for (let k = bestL; k <= bestR; k++) fin[k] = 'ans';
    frames.push({
      note: `right reached the end. The longest piece with no repeated letter is ${piece(bestL, bestR)} (places ${bestL} to ${bestR}), so best = <b>${best}</b>. left and right each moved at most ${n} times.`,
      arrays: [{ label: 's', values: [...ch], cls: fin }],
      vars: { best },
      done: true,
      result: String(best)
    });
    return frames;
  }
});
