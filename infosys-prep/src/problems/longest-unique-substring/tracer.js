TRACE.register('longest-unique-substring', {
  inputs: [
    { id: 'text', label: 'text (letters, no spaces)', value: 'programming' }
  ],
  run(inp, T) {
    const text = T.str(inp.text);
    T.check(text.length >= 1, 'Type at least one letter.');
    T.check(!/\s/.test(text), 'Type the letters without spaces.');
    T.check(text.length <= 16, 'Use 16 letters or fewer so the steps stay readable.');

    const letters = text.split('');
    const n = letters.length;
    const columns = [...new Set(letters)];          // columns of the count table, in first-seen order
    const count = {};
    columns.forEach(letter => { count[letter] = 0; });
    const frames = [];
    let left = 0, longest = 0, bestLeft = 0, bestRight = -1;

    function cells(from, to, extra) {
      const cls = {};
      for (let position = 0; position < from; position++) cls[position] = 'dim';
      for (let position = from; position <= to; position++) cls[position] = 'win';
      return Object.assign(cls, extra || {});
    }
    function ptrs(from, to) {
      if (from > to) return { [to]: 'R' };
      if (from === to) return { [from]: 'L R' };
      return { [from]: 'L', [to]: 'R' };
    }
    function table(marks) {             // marks: { letter: cls }
      const cls = {};
      for (const [letter, mark] of Object.entries(marks || {})) cls['0,' + columns.indexOf(letter)] = mark;
      return { title: 'count (how many times each letter is inside the window)', rowLabels: ['count'], colLabels: [...columns], cells: [columns.map(letter => count[letter])], cls };
    }
    const piece = (from, to) => '"' + text.slice(from, to + 1) + '"';

    frames.push({
      note: `The text "${text}" has ${n} letter${n === 1 ? '' : 's'}. We want the longest block of neighbouring letters in which no letter appears twice. We keep one block, the <b>window</b>, from position left (L) to position right (R). It starts empty and every count is 0. right moves one letter at a time. If a letter ends up in the window twice, left moves forward to let letters go.`,
      arrays: [{ label: 'text', values: [...letters] }],
      table: table(),
      vars: { left: 0, longest: 0 }
    });

    for (let right = 0; right < n; right++) {
      const letter = letters[right];
      count[letter]++;
      if (count[letter] === 1) {
        const length = right - left + 1;
        const better = length > longest;
        if (better) { longest = length; bestLeft = left; bestRight = right; }
        frames.push({
          note: `right moves to position ${right}: "${letter}" comes into the window. count["${letter}"] is 1, so there is no repeat` + (right > 0 && text.lastIndexOf(letter, right - 1) >= 0 ? ` (the earlier "${letter}" already left the window).` : '.') + ` The window ${piece(left, right)} has length ${length}.` +
            (better ? ` That is the longest so far: longest = ${longest}.` : ` Not longer than longest = ${longest}.`),
          arrays: [{ label: 'text', values: [...letters], cls: cells(left, right, { [right]: better ? 'ok' : 'cur' }), ptrs: ptrs(left, right) }],
          table: table({ [letter]: 'cur' }),
          vars: { left, right, 'right - left + 1': length, longest }
        });
        continue;
      }
      frames.push({
        note: `right moves to position ${right}: "${letter}" comes into the window. Now "${letter}" is in the window <b>twice</b> (count["${letter}"] = 2). That breaks the rule, so we let letters go from the left until the old "${letter}" is out.`,
        arrays: [{ label: 'text', values: [...letters], cls: cells(left, right, { [right]: 'bad' }), ptrs: ptrs(left, right) }],
        table: table({ [letter]: 'bad' }),
        vars: { left, right, longest }
      });
      while (count[letter] > 1) {
        const leaving = letters[left];
        count[leaving]--;
        left++;
        let note = `The letter at position ${left - 1}, "${leaving}", leaves the window (count["${leaving}"] goes down by 1), and left moves to position ${left}.`;
        if (count[letter] > 1) note += ` count["${letter}"] is still 2, so the old "${letter}" is still inside: we let one more letter go.`;
        else {
          const length = right - left + 1;
          const better = length > longest;
          if (better) { longest = length; bestLeft = left; bestRight = right; }
          note += ` The old "${letter}" is gone, so the window ${piece(left, right)} has no repeats. Its length is ${length}.` +
            (better ? ` That is the longest so far: longest = ${longest}.` : ` Not longer than longest = ${longest}.`);
        }
        frames.push({
          note,
          arrays: [{ label: 'text', values: [...letters], cls: cells(left, right, { [left - 1]: 'bad' }), ptrs: ptrs(left, right) }],
          table: table(Object.assign({ [leaving]: 'cur' }, { [letter]: count[letter] > 1 ? 'bad' : 'ok' })),
          vars: count[letter] > 1 ? { left, right, longest } : { left, right, 'right - left + 1': right - left + 1, longest }
        });
      }
    }

    const finished = {};
    for (let position = bestLeft; position <= bestRight; position++) finished[position] = 'ans';
    frames.push({
      note: `right reached the end. The longest block with no repeated letter is ${piece(bestLeft, bestRight)} (positions ${bestLeft} to ${bestRight}), so longest = <b>${longest}</b>. left and right each moved at most ${n} times.`,
      arrays: [{ label: 'text', values: [...letters], cls: finished }],
      vars: { longest },
      done: true,
      result: String(longest)
    });
    return frames;
  }
});
