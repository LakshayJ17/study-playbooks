TRACE.register('equal-pieces', {
  inputs: [
    { id: 'text', label: 'text (the string of letters)', value: 'abccdcabacda' }
  ],
  run(inp, T) {
    const text = T.str(inp.text);
    T.check(text.length >= 1, 'Type a string first.');
    T.check(text.length <= 20, 'Use 20 characters or fewer so the steps stay readable.');
    T.check(!/\s/.test(text), 'The string should have no spaces.');

    const chars = text.split('');
    const count = {};
    const frames = [];
    frames.push({
      note: `The string has ${chars.length} letters. We may rearrange them freely and must cut them into identical pieces, as many as possible. Positions do not matter, so first we count how many times each letter appears.`,
      arrays: [{ label: 'text', values: [...chars] }],
      vars: { pieces: 0 }
    });

    const seen = {};
    chars.forEach((letter, i) => {
      count[letter] = (count[letter] || 0) + 1;
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      seen[i] = true;
      if (i === chars.length - 1 || i % 3 === 2) {   // show every 3rd letter to keep it short
        frames.push({
          note: `Counting: letter ${i + 1} of ${chars.length} is "${letter}", so count["${letter}"] goes up by 1, to ${count[letter]}. (The player shows every third letter to keep it short.)`,
          arrays: [{ label: 'text', values: [...chars], cls, ptrs: { [i]: 'i' } }],
          vars: Object.fromEntries(Object.entries(count).map(([letter, times]) => ["count['" + letter + "']", times]))
        });
      }
    });

    const letters = Object.keys(count).sort();
    const counts = letters.map(letter => count[letter]);
    let pieces = 0;
    const gcd = (first, second) => (second === 0 ? first : gcd(second, first % second));
    letters.forEach((letter, i) => {
      const before = pieces;
      pieces = gcd(pieces, count[letter]);
      frames.push({
        note: `"${letter}" appears ${count[letter]} time${count[letter] === 1 ? '' : 's'}. Every piece must get the same number of "${letter}", so the number of pieces must divide ${count[letter]}. ${before === 0 ? 'No earlier count limits it yet (pieces = 0, and every number divides 0).' : `It must also divide the earlier counts, and pieces = ${before} is the biggest number that does.`} So pieces = gcd(${before}, ${count[letter]}) = <b>${pieces}</b>.`,
        arrays: [{ label: 'letter', values: [...letters], cls: { [i]: 'cur' } }, { label: 'count', values: [...counts], cls: { [i]: 'cur' } }],
        vars: { times: count[letter], pieces }
      });
    });

    const piece = letters.map(letter => letter.repeat(count[letter] / pieces)).join('');
    frames.push({
      note: `Every letter is done. The biggest number that divides every count is ${pieces}. Each piece gets every count divided by ${pieces}, so each piece is "${piece}", and the string becomes ${pieces} cop${pieces === 1 ? 'y' : 'ies'} of it.`,
      arrays: [{ label: 'one piece', values: piece.split(''), cls: Object.fromEntries(piece.split('').map((_, i) => [i, 'ans'])) }],
      done: true,
      result: String(pieces),
      vars: { pieces }
    });
    return frames;
  }
});
