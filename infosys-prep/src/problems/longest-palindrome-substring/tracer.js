TRACE.register('longest-palindrome-substring', {
  inputs: [
    { id: 'word', label: 'word', value: 'abaxyzzyxf' }
  ],
  run(inp, T) {
    const word = T.str(inp.word);
    T.check(word.length > 0, 'Type a word first.');
    T.check(!/\s/.test(word), 'Use one word without spaces.');
    T.check(word.length <= 12, 'Use 12 letters or fewer so the steps stay readable.');
    const letters = word.split('');
    const n = letters.length;
    const frames = [];
    let start = 0, longest = 1;

    function look(left, right, found) {
      const cls = {};
      for (let position = left + 1; position <= right - 1; position++) cls[position] = found ? 'ok' : 'win';
      if (left >= 0 && right < n) { cls[left] = 'bad'; cls[right] = 'bad'; }
      const ptrs = {};
      if (left >= 0) ptrs[left] = 'L';
      if (right < n) ptrs[right] = (right === left ? 'L' : 'R');
      return { label: 'word', values: [...letters], cls, ptrs };
    }
    const bestText = () => letters.slice(start, start + longest).join('');

    frames.push({
      note: `The word "${word}" has ${n} letters. We want the longest piece of neighbouring letters that reads the same forwards and backwards. Every palindrome has a middle: either one letter (odd length, gap = 0) or the gap between two letters (even length, gap = 1). For each centre we start <b>left</b> (L) and <b>right</b> (R) there and grow outwards while word[left] == word[right]. To begin, longest = 1: the single letter '${letters[0]}'.`,
      arrays: [{ label: 'word', values: [...letters] }],
      vars: { start, longest, 'best piece': bestText() }
    });

    for (let centre = 0; centre < n; centre++) {
      for (let gap = 0; gap < 2; gap++) {
        let left = centre, right = centre + gap;
        while (left >= 0 && right < n && letters[left] === letters[right]) { left--; right++; }
        const length = right - left - 1;
        const where = gap === 0 ? `middle on position ${centre} ('${letters[centre]}')` : (centre + 1 < n ? `middle in the gap between positions ${centre} and ${centre + 1}` : `middle after the last letter`);
        const why = (left >= 0 && right < n) ? `stops because word[${left}] = '${letters[left]}' and word[${right}] = '${letters[right]}' differ (red)` : 'stops at the edge of the word';
        let note;
        if (length === 0) {
          note = `centre = ${centre}, gap = 1, ${where}: ${right < n ? `'${letters[centre]}' and '${letters[centre + 1]}' differ, so no even-length palindrome has its middle here.` : 'there is nothing to its right, so no even-length palindrome.'}`;
        } else if (length === 1) {
          note = `centre = ${centre}, gap = 0, ${where}: we get only the letter itself, because the growth ${why}. Length 1 is not longer than longest = ${longest}.`;
        } else {
          const piece = letters.slice(left + 1, right).join('');
          const leftText = left < 0 ? `(&minus;${-left})` : String(left);
          note = `centre = ${centre}, gap = ${gap}, ${where}: it grows to '${piece}' and ${why}. Length right &minus; left &minus; 1 = ${right} &minus; ${leftText} &minus; 1 = ${length}.`;
          if (length > longest) {
            longest = length; start = left + 1;
            note += ` That is longer than the best so far, so longest = ${longest} and start = left + 1 = ${start}.`;
          } else if (length > 1) {
            note += ` Not longer than longest = ${longest}, so nothing changes.`;
          }
        }
        frames.push({
          note,
          arrays: [look(left, right, length > 1 && start === left + 1 && longest === length)],
          vars: { centre, gap, left, right, start, longest, 'best piece': bestText() }
        });
      }
    }

    const finished = {};
    for (let position = 0; position < n; position++) finished[position] = (position >= start && position < start + longest) ? 'ans' : 'dim';
    frames.push({
      note: `Every middle has been tried. The longest palindrome starts at position ${start} and has ${longest} letters: <b>${bestText()}</b>.`,
      arrays: [{ label: 'word', values: [...letters], cls: finished }],
      vars: { start, longest },
      done: true,
      result: bestText()
    });
    return frames;
  }
});
