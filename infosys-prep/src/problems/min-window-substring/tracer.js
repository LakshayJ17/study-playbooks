TRACE.register('min-window-substring', {
  inputs: [
    { id: 's', label: 's (the long text)', value: 'AXBYCAZB' },
    { id: 't', label: 't (characters to cover)', value: 'ABC' }
  ],
  run(inp, T) {
    const s = T.str(inp.s), t = T.str(inp.t);
    T.check(s.length > 0 && t.length > 0, 'Type both s and t.');
    T.check(/^[A-Za-z]+$/.test(s) && /^[A-Za-z]+$/.test(t), 'Use English letters only, with no spaces.');
    T.check(s.length <= 14, 'Use at most 14 letters in s so the steps stay readable.');
    T.check(t.length <= 6, 'Use at most 6 letters in t.');

    const chars = s.split('');
    const need = {};
    for (const ch of t) need[ch] = (need[ch] || 0) + 1;
    const keys = Object.keys(need);
    let missing = t.length;
    let left = 0, bestLen = s.length + 1, bestStart = 0;
    const frames = [];

    function table(hl) {
      const cls = {};
      if (hl != null && keys.includes(hl)) cls['0,' + keys.indexOf(hl)] = 'cur';
      return { title: 'need (for the characters of t; below 0 = spare copies)', rowLabels: ['need'], colLabels: [...keys], cells: [keys.map(k => need[k])], cls };
    }
    function view(right, extra) {
      const cls = {};
      for (let j = left; j <= right; j++) cls[j] = 'win';
      if (bestLen <= s.length) for (let j = bestStart; j < bestStart + bestLen; j++) if (!(j >= left && j <= right)) cls[j] = 'cmp';
      Object.assign(cls, extra || {});
      const p = {};
      if (right >= 0) { if (left === right) p[left] = 'L R'; else { if (left <= right) p[left] = 'L'; p[right] = 'R'; } }
      return [{ label: 's (teal = window s[left..right], outlined = best so far)', values: [...chars], cls, ptrs: p }];
    }
    const best = () => (bestLen <= s.length ? s.substr(bestStart, bestLen) : '-');

    frames.push({
      note: `need starts as the counts of t, and missing = len(t) = ${t.length}. The window is empty. L is left and R is right.`,
      arrays: view(-1), table: table(null), vars: { missing, best_len: '-', best_start: bestStart }
    });

    for (let right = 0; right < s.length; right++) {
      const ch = s[right];
      const wasNeeded = (need[ch] || 0) > 0;
      if (wasNeeded) missing--;
      need[ch] = (need[ch] || 0) - 1;
      frames.push({
        note: wasNeeded
          ? `right = ${right}: '${ch}' comes in. t still needed it, so missing drops to ${missing}.`
          : `right = ${right}: '${ch}' comes in. ${keys.includes(ch) ? `It is a spare copy (need['${ch}'] is now ${need[ch]})` : `t does not use '${ch}'`}, so missing stays ${missing}.`,
        arrays: view(right, { [right]: 'cur' }), table: table(ch), vars: { left, right, missing, best_len: bestLen <= s.length ? bestLen : '-', best_start: bestStart }
      });
      while (missing === 0) {
        const len = right - left + 1;
        let note = `missing = 0: s[${left}..${right}] = "${s.slice(left, right + 1)}" covers all of t. Its length is ${len}`;
        if (len < bestLen) { bestLen = len; bestStart = left; note += `, the shortest so far: best = "${best()}"`; }
        else if (len === bestLen) note += `, the same as best = "${best()}". A tie keeps the earlier one, because we only update when strictly shorter`;
        else note += `, longer than best = "${best()}"`;
        const gone = s[left];
        need[gone] = (need[gone] || 0) + 1;
        const lost = need[gone] > 0;
        if (lost) missing++;
        note += `. Now try to shrink: '${gone}' leaves from the left. ${lost ? `t needs it, so missing becomes ${missing}` : `It was spare, so the window still covers t`}.`;
        const oldLeft = left;
        left++;
        frames.push({
          note,
          arrays: view(right, { [oldLeft]: lost ? 'bad' : 'dim' }), table: table(gone), vars: { left, right, missing, best_len: bestLen <= s.length ? bestLen : '-', best_start: bestStart }
        });
      }
    }

    const result = bestLen <= s.length ? best() : '-1';
    frames.push({
      note: bestLen <= s.length
        ? `right has reached the end. The shortest window that covers t is <b>${result}</b> (start ${bestStart}, length ${bestLen}).`
        : `right has reached the end and missing never became 0: s cannot cover t. Print -1.`,
      arrays: [{ label: 's', values: [...chars], cls: bestLen <= s.length ? Object.fromEntries(Array.from({ length: bestLen }, (_, j) => [bestStart + j, 'ans'])) : {} }],
      table: table(null), vars: { best_len: bestLen <= s.length ? bestLen : '-', best_start: bestStart },
      done: true, result
    });
    return frames;
  }
});
