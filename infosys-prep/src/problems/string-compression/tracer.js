TRACE.register('string-compression', {
  inputs: [
    { id: 's', label: 's (word)', value: 'aaabbcaa' }
  ],
  run(inp, T) {
    const s = T.str(inp.s);
    T.check(s.length > 0, 'Type a word first.');
    T.check(!/\s/.test(s), 'Use one word without spaces.');
    T.check(/^[a-z]+$/.test(s), 'Use lowercase letters a to z only.');
    T.check(s.length <= 14, 'Use 14 letters or fewer so the steps stay readable.');

    const chars = s.split('');
    const n = chars.length;
    const frames = [];
    const out = [];

    function look(i, j, stopped) {
      const cls = {};
      for (let k = 0; k < i; k++) cls[k] = 'dim';
      for (let k = i; k < j; k++) cls[k] = 'win';
      if (j < n) cls[j] = stopped ? 'bad' : 'cur';
      const ptrs = { [i]: 'i' };
      if (j < n) ptrs[j] = (i === j ? 'i,j' : 'j');
      return { label: 's', values: [...chars], cls, ptrs };
    }

    frames.push({
      note: '<code>i</code> marks where a run of equal letters starts. <code>j</code> starts at <code>i</code> and moves right while it sees the same letter as <code>s[i]</code>. Teal = the run so far.',
      arrays: [{ label: 's', values: [...chars] }],
      vars: { n, out: '(empty)' }
    });

    let i = 0;
    while (i < n) {
      let j = i;
      while (j < n && chars[j] === chars[i]) {
        frames.push({
          note: `<code>s[${j}]</code> = '${chars[j]}' is the same as <code>s[${i}]</code> = '${chars[i]}', so it belongs to this run. <code>j</code> moves on to ${j + 1}.`,
          arrays: [look(i, j, false)],
          vars: { i, j, out: out.join('') || '(empty)' }
        });
        j++;
      }
      const stop = j < n ? `<code>s[${j}]</code> = '${chars[j]}' is a different letter` : `<code>j</code> = ${j} is past the end of the word`;
      out.push(chars[i], String(j - i));
      frames.push({
        note: `${stop}, so the run stops. It covers places ${i} to ${j - 1}: <code>j &minus; i</code> = ${j} &minus; ${i} = <b>${j - i}</b> letter${j - i === 1 ? '' : 's'}. Write '${chars[i]}' and ${j - i}. Then <code>i</code> jumps to ${j}.`,
        arrays: [look(i, j, true)],
        vars: { i, j, 'j - i': j - i, out: out.join('') }
      });
      i = j;
    }

    frames.push({
      note: `<code>i</code> reached the end of the word. Gluing the pieces together gives <b>${out.join('')}</b>.`,
      arrays: [{ label: 's', values: [...chars], cls: Object.fromEntries(chars.map((_, k) => [k, 'dim'])) }],
      vars: { out: out.join('') },
      done: true,
      result: out.join('')
    });
    return frames;
  }
});
