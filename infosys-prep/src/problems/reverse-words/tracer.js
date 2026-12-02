TRACE.register('reverse-words', {
  inputs: [
    { id: 'line', label: 'line (the sentence; extra spaces are fine)', value: '  the sky   is blue  ' }
  ],
  run(inp, T) {
    const line = String(inp.line == null ? '' : inp.line).replace(/[\r\n]+/g, ' ');
    T.check(line.length <= 40, 'Use a line of 40 characters or fewer so the steps stay readable.');
    const words = line.split(/\s+/).filter(Boolean);    // what Python's line.split() gives
    T.check(words.length > 0, 'Type at least one word.');
    T.check(words.length <= 10, 'Use 10 words or fewer so the steps stay readable.');

    const chars = line.split('').map(c => (c === ' ' ? '·' : c));
    const inWord = {};
    line.split('').forEach((c, j) => { if (c !== ' ') inWord[j] = 'win'; });
    const spaces = line.split('').filter(c => c === ' ').length;
    const frames = [];
    const backwards = [];

    frames.push({
      note: `We must print the words of this line from the last word to the first, with exactly one space between words. The line has ${line.length} characters. Each dot · is a space: there are ${spaces} of them. The teal runs are the words. Gaps can be wide, and the line may start or end with spaces.`,
      arrays: [{ label: 'line (· = space)', values: chars, cls: inWord }]
    });

    frames.push({
      note: `Cut the line into words. Python <code>line.split()</code> (Java: <code>line.trim().split("\\\\s+")</code>) cuts at every run of spaces and throws away the empty pieces. So <code>words</code> has ${words.length} word${words.length === 1 ? '' : 's'}, and the extra spaces are already gone.`,
      arrays: [
        { label: 'line (· = space)', values: chars, cls: inWord },
        { label: 'words', values: [...words] }
      ],
      vars: { 'len(words)': words.length }
    });

    for (let i = words.length - 1; i >= 0; i--) {
      backwards.push(words[i]);
      const cls = {};
      for (let j = i + 1; j < words.length; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      frames.push({
        note: i === words.length - 1
          ? `The answer starts with the last word, so start at i = len(words) &minus; 1 = ${i}. Add words[${i}] = '${words[i]}' to the list backwards.`
          : `Move i one place left, to ${i}. Add words[${i}] = '${words[i]}' to the end of backwards. Grey words are already in backwards.`,
        arrays: [
          { label: 'words', values: [...words], cls, ptrs: { [i]: 'i' } },
          { label: 'backwards', values: [...backwards], cls: { [backwards.length - 1]: 'ok' } }
        ],
        vars: { i, 'words[i]': words[i] }
      });
    }

    const result = backwards.join(' ');
    frames.push({
      note: `i went below 0, so every word is in backwards, last word first. Join them once, with one space between words: <b>${result}</b>. No space at the start or the end.`,
      arrays: [
        { label: 'words', values: [...words], cls: Object.fromEntries(words.map((_, j) => [j, 'dim'])) },
        { label: 'backwards', values: [...backwards], cls: Object.fromEntries(backwards.map((_, j) => [j, 'ans'])) }
      ],
      done: true,
      result
    });
    return frames;
  }
});
