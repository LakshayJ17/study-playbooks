TRACE.register('anagram-check', {
  inputs: [
    { id: 'first', label: 'first word', value: 'listen' },
    { id: 'second', label: 'second word', value: 'silent' }
  ],
  run(inp, T) {
    const first = T.str(inp.first), second = T.str(inp.second);
    T.check(first.length > 0 && second.length > 0, 'Type both words.');
    T.check(/^[a-z]+$/.test(first) && /^[a-z]+$/.test(second), 'Use small letters a to z only, one word in each box.');
    T.check(first.length <= 10 && second.length <= 10, 'Use 10 letters or fewer in each word so the steps stay readable.');

    const frames = [];
    const firstLetters = first.split(''), secondLetters = second.split('');
    if (first.length !== second.length) {
      frames.push({
        note: `We want to know if "${first}" and "${second}" use the same letters, each the same number of times. The first word has ${first.length} letters but the second has ${second.length}. Words of different lengths can never match, so we print NO at once.`,
        arrays: [{ label: 'first', values: firstLetters }, { label: 'second', values: secondLetters }],
        vars: { 'len(first)': first.length, 'len(second)': second.length },
        done: true,
        result: 'NO'
      });
      return frames;
    }

    const used = [...new Set(firstLetters.concat(secondLetters))].sort();   // only the boxes that get used, in a..z order
    const count = new Array(26).fill(0);
    const boxOf = letter => letter.charCodeAt(0) - 97;
    function table(hl, cls) {
      const marks = {};
      if (hl) { marks['0,' + used.indexOf(hl)] = 'cur'; marks['2,' + used.indexOf(hl)] = cls || 'cur'; }
      return {
        title: 'count (only the boxes this input uses)',
        rowLabels: ['letter', 'box', 'count'],
        colLabels: null,
        cells: [used, used.map(boxOf), used.map(letter => count[boxOf(letter)])],
        cls: marks
      };
    }

    frames.push({
      note: `We want to know if "${first}" and "${second}" use the same letters, each the same number of times. Both have ${first.length} letters, so they might. The list count has 26 boxes, all 0: box 0 counts 'a', box 1 counts 'b', and so on up to box 25 for 'z'. The table shows only the boxes these words use.`,
      arrays: [{ label: 'first', values: firstLetters }, { label: 'second', values: secondLetters }],
      table: table(null),
      vars: { 'len(first)': first.length, 'len(second)': second.length }
    });

    firstLetters.forEach((letter, i) => {
      count[boxOf(letter)]++;
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      frames.push({
        note: `The first word adds its letters. Its letter at position ${i} is '${letter}'. The box for '${letter}' is ord('${letter}') &minus; ord('a') = ${letter.charCodeAt(0)} &minus; 97 = ${boxOf(letter)}. We add 1, so count[${boxOf(letter)}] is now ${count[boxOf(letter)]}.`,
        arrays: [{ label: 'first', values: firstLetters, cls, ptrs: { [i]: 'i' } }, { label: 'second', values: secondLetters }],
        table: table(letter),
        vars: { letter, box: boxOf(letter), 'count[box]': count[boxOf(letter)] }
      });
    });

    secondLetters.forEach((letter, i) => {
      count[boxOf(letter)]--;
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      frames.push({
        note: `The second word takes its letters away. Its letter at position ${i} is '${letter}', which uses box ${boxOf(letter)}. We take 1 away, so count[${boxOf(letter)}] is now ${count[boxOf(letter)]}.${count[boxOf(letter)] < 0 ? ` Below 0 means the second word has more '${letter}'s than the first.` : ''}`,
        arrays: [{ label: 'first', values: firstLetters, cls: Object.fromEntries(firstLetters.map((_, j) => [j, 'dim'])) }, { label: 'second', values: secondLetters, cls, ptrs: { [i]: 'i' } }],
        table: table(letter, count[boxOf(letter)] < 0 ? 'bad' : 'cur'),
        vars: { letter, box: boxOf(letter), 'count[box]': count[boxOf(letter)] }
      });
    });

    const wrong = used.find(letter => count[boxOf(letter)] !== 0);
    const last = table(null);
    used.forEach((letter, j) => { last.cls['2,' + j] = count[boxOf(letter)] === 0 ? 'ok' : 'bad'; });
    frames.push({
      note: wrong === undefined
        ? 'Every box is back to 0: each letter was added as many times as it was taken away. So both words use each letter the same number of times. Print YES.'
        : `count[${boxOf(wrong)}], the box for '${wrong}', ends at ${count[boxOf(wrong)]}, not 0. So '${wrong}' appears ${count[boxOf(wrong)] > 0 ? 'more' : 'fewer'} times in the first word than in the second. Print NO.`,
      arrays: [{ label: 'first', values: firstLetters }, { label: 'second', values: secondLetters }],
      table: last,
      done: true,
      result: wrong === undefined ? 'YES' : 'NO'
    });
    return frames;
  }
});
