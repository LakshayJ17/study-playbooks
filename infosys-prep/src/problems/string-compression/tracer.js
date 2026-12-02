TRACE.register('string-compression', {
  inputs: [
    { id: 'word', label: 'word', value: 'aaabbcaa' }
  ],
  run(inp, T) {
    const word = T.str(inp.word);
    T.check(word.length > 0, 'Type a word first.');
    T.check(!/\s/.test(word), 'Use one word without spaces.');
    T.check(/^[a-z]+$/.test(word), 'Use lowercase letters a to z only.');
    T.check(word.length <= 14, 'Use 14 letters or fewer so the steps stay readable.');

    const chars = word.split('');
    const n = chars.length;
    const frames = [];
    const compressed = [];

    function look(start, end, stopped) {
      const cls = {};
      for (let k = 0; k < start; k++) cls[k] = 'dim';
      for (let k = start; k < end; k++) cls[k] = 'win';
      if (end < n) cls[end] = stopped ? 'bad' : 'cur';
      const ptrs = { [start]: 'start' };
      if (end < n) ptrs[end] = (start === end ? 'start, end' : 'end');
      return { label: 'word', values: [...chars], cls, ptrs };
    }

    frames.push({
      note: `The word is ${word}. We want to write each run (a group of the same letter standing side by side) as its letter followed by its length. <code>start</code> marks where a run starts. <code>end</code> begins at <code>start</code> and moves right while it sees the same letter as <code>word[start]</code>. Teal = the run so far.`,
      arrays: [{ label: 'word', values: [...chars] }],
      vars: { n, compressed: '(empty)' }
    });

    let start = 0;
    while (start < n) {
      let end = start;
      while (end < n && chars[end] === chars[start]) {
        frames.push({
          note: `<code>word[${end}]</code> = '${chars[end]}' is the same as <code>word[${start}]</code> = '${chars[start]}', so it belongs to this run. <code>end</code> moves on to ${end + 1}.`,
          arrays: [look(start, end, false)],
          vars: { start, end, compressed: compressed.join('') || '(empty)' }
        });
        end++;
      }
      const stop = end < n ? `<code>word[${end}]</code> = '${chars[end]}' is a different letter` : `<code>end</code> = ${end} is past the last letter`;
      compressed.push(chars[start], String(end - start));
      frames.push({
        note: `${stop}, so the run stops. It covers positions ${start} to ${end - 1}: <code>end &minus; start</code> = ${end} &minus; ${start} = <b>${end - start}</b> letter${end - start === 1 ? '' : 's'}. Write '${chars[start]}' and ${end - start}. Then <code>start</code> jumps to ${end}.`,
        arrays: [look(start, end, true)],
        vars: { start, end, 'end - start': end - start, compressed: compressed.join('') }
      });
      start = end;
    }

    frames.push({
      note: `<code>start</code> reached the end of the word. Gluing the pieces together gives <b>${compressed.join('')}</b>.`,
      arrays: [{ label: 'word', values: [...chars], cls: Object.fromEntries(chars.map((_, k) => [k, 'dim'])) }],
      vars: { compressed: compressed.join('') },
      done: true,
      result: compressed.join('')
    });
    return frames;
  }
});
