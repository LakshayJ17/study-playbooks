TRACE.register('min-window-substring', {
  inputs: [
    { id: 'text', label: 'text (the long text)', value: 'AXBYCAZB' },
    { id: 'target', label: 'target (letters to cover)', value: 'ABC' }
  ],
  run(inp, T) {
    const text = T.str(inp.text), target = T.str(inp.target);
    T.check(text.length > 0 && target.length > 0, 'Type both text and target.');
    T.check(/^[A-Za-z]+$/.test(text) && /^[A-Za-z]+$/.test(target), 'Use English letters only, with no spaces.');
    T.check(text.length <= 14, 'Use at most 14 letters in text so the steps stay readable.');
    T.check(target.length <= 6, 'Use at most 6 letters in target.');

    const letters = text.split('');
    const wanted = {};   // wanted[letter] = how many more copies the window still needs (below 0 = spare)
    for (const letter of target) wanted[letter] = (wanted[letter] || 0) + 1;
    const keys = Object.keys(wanted);
    let missing = target.length;
    let left = 0, bestLen = text.length + 1, bestStart = 0;
    const frames = [];

    function table(hl) {
      const cls = {};
      if (hl != null && keys.includes(hl)) cls['0,' + keys.indexOf(hl)] = 'cur';
      return { title: 'wanted: how many more copies the window needs (below 0 = spare copies)', rowLabels: ['wanted'], colLabels: [...keys], cells: [keys.map(letter => wanted[letter])], cls };
    }
    function view(right, extra) {
      const cls = {};
      for (let j = left; j <= right; j++) cls[j] = 'win';
      if (bestLen <= text.length) for (let j = bestStart; j < bestStart + bestLen; j++) if (!(j >= left && j <= right)) cls[j] = 'cmp';
      Object.assign(cls, extra || {});
      const ptrs = {};
      if (right >= 0) { if (left === right) ptrs[left] = 'L R'; else { if (left <= right) ptrs[left] = 'L'; ptrs[right] = 'R'; } }
      return [{ label: 'text (teal = the window from left to right, outlined = best so far)', values: [...letters], cls, ptrs }];
    }
    const best = () => (bestLen <= text.length ? text.substr(bestStart, bestLen) : '-');

    frames.push({
      note: `We look for the shortest piece of ${text} that holds every letter of ${target}, repeats included. The window is the piece from position left (L) to position right (R); it starts empty. wanted[letter] = how many more copies of that letter the window still needs, so it starts as the target's counts. missing = how many target letters the window still lacks = ${target.length}.`,
      arrays: view(-1), table: table(null), vars: { missing, best_len: '-', best_start: bestStart }
    });

    for (let right = 0; right < text.length; right++) {
      const letter = text[right];
      const wasNeeded = (wanted[letter] || 0) > 0;
      if (wasNeeded) missing--;
      wanted[letter] = (wanted[letter] || 0) - 1;
      frames.push({
        note: wasNeeded
          ? `right moves to position ${right}, so '${letter}' comes into the window. The window still needed a '${letter}', so missing drops to ${missing}.`
          : `right moves to position ${right}, so '${letter}' comes into the window. ${keys.includes(letter) ? `The window already had enough of it, so it is a spare copy (wanted['${letter}'] is now ${wanted[letter]})` : `The target does not use '${letter}'`}, so missing stays ${missing}.`,
        arrays: view(right, { [right]: 'cur' }), table: table(letter), vars: { left, right, missing, best_len: bestLen <= text.length ? bestLen : '-', best_start: bestStart }
      });
      while (missing === 0) {
        const len = right - left + 1;
        let note = `missing = 0, so the window from position ${left} to position ${right}, "${text.slice(left, right + 1)}", covers all of the target. Its length is ${len}`;
        if (len < bestLen) { bestLen = len; bestStart = left; note += `, the shortest so far: best = "${best()}"`; }
        else if (len === bestLen) note += `, the same as best = "${best()}". A tie keeps the earlier one, because we only update when strictly shorter`;
        else note += `, longer than best = "${best()}"`;
        const leaving = text[left];
        wanted[leaving] = (wanted[leaving] || 0) + 1;
        const lost = wanted[leaving] > 0;
        if (lost) missing++;
        note += `. Now try a shorter window: '${leaving}' leaves from the left. ${lost ? `The target needs it, so missing becomes ${missing}` : `It was not needed, so the window still covers the target`}.`;
        const oldLeft = left;
        left++;
        frames.push({
          note,
          arrays: view(right, { [oldLeft]: lost ? 'bad' : 'dim' }), table: table(leaving), vars: { left, right, missing, best_len: bestLen <= text.length ? bestLen : '-', best_start: bestStart }
        });
      }
    }

    const result = bestLen <= text.length ? best() : '-1';
    frames.push({
      note: bestLen <= text.length
        ? `right has reached the end. The shortest window that covers target is <b>${result}</b> (start ${bestStart}, length ${bestLen}).`
        : `right has reached the end and missing never became 0: no piece of the text holds every target letter. Print -1.`,
      arrays: [{ label: 'text', values: [...letters], cls: bestLen <= text.length ? Object.fromEntries(Array.from({ length: bestLen }, (_, j) => [bestStart + j, 'ans'])) : {} }],
      table: table(null), vars: { best_len: bestLen <= text.length ? bestLen : '-', best_start: bestStart },
      done: true, result
    });
    return frames;
  }
});
