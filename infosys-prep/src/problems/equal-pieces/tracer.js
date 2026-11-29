TRACE.register('equal-pieces', {
  inputs: [
    { id: 's', label: 's (the string)', value: 'abccdcabacda' }
  ],
  run(inp, T) {
    const s = T.str(inp.s);
    T.check(s.length >= 1, 'Type a string first.');
    T.check(s.length <= 20, 'Use 20 characters or fewer so the steps stay readable.');
    T.check(!/\s/.test(s), 'The string should have no spaces.');

    const chars = s.split('');
    const count = {};
    const frames = [];
    frames.push({
      note: 'We may rearrange the letters freely, so their positions do not matter. We only need to know how many of each letter there are.',
      arrays: [{ label: 's', values: [...chars] }],
      vars: { pieces: 0 }
    });

    const seen = {};
    chars.forEach((ch, i) => {
      count[ch] = (count[ch] || 0) + 1;
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      seen[i] = true;
      if (i === chars.length - 1 || i % 3 === 2) {   // show every 3rd letter to keep it short
        frames.push({
          note: `Counting... letter ${i + 1} of ${chars.length} is ch = "${ch}", so count["${ch}"] goes up by 1.`,
          arrays: [{ label: 's', values: [...chars], cls, ptrs: { [i]: 'ch' } }],
          vars: Object.fromEntries(Object.entries(count).map(([k, v]) => ["count['" + k + "']", v]))
        });
      }
    });

    const letters = Object.keys(count).sort();
    const vals = letters.map(l => count[l]);
    let g = 0;
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    letters.forEach((l, i) => {
      const before = g;
      g = gcd(g, count[l]);
      frames.push({
        note: `Every piece must get the same number of "${l}". So the number of pieces must divide c = ${count[l]}. pieces = gcd(${before}, ${count[l]}) = <b>${g}</b>.`,
        arrays: [{ label: 'letter', values: letters.map((x, k) => x), cls: { [i]: 'cur' } }, { label: 'count', values: [...vals], cls: { [i]: 'cur' } }],
        vars: { c: count[l], pieces: g }
      });
    });

    const piece = letters.map(l => l.repeat(count[l] / g)).join('');
    frames.push({
      note: `The gcd is ${g}. Each piece is "${piece}" (every count divided by ${g}). The string becomes ${g} copies of it.`,
      arrays: [{ label: 'one piece', values: piece.split(''), cls: Object.fromEntries(piece.split('').map((_, i) => [i, 'ans'])) }],
      done: true,
      result: String(g),
      vars: { pieces: g }
    });
    return frames;
  }
});
