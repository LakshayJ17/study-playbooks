TRACE.register('lcs', {
  inputs: [
    { id: 'first', label: 'first (the rows)', value: 'ABCBDAB' },
    { id: 'second', label: 'second (the columns)', value: 'BDCAB' }
  ],
  run(inp, T) {
    const first = T.str(inp.first), second = T.str(inp.second);
    T.check(first.length > 0 && second.length > 0, 'Type both strings.');
    T.check(!/\s/.test(first) && !/\s/.test(second), 'Use strings without spaces.');
    T.check(first.length <= 8 && second.length <= 8, 'Keep each string at 8 characters or fewer so the table fits.');

    const m = first.length, n = second.length;
    const longest = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    const filled = Array.from({ length: m + 1 }, (_, i) => Array(n + 1).fill(i === 0));
    for (let i = 0; i <= m; i++) filled[i][0] = true;
    const frames = [];
    const rowLabels = ['∅', ...first.split('').map((letter, i) => `${i + 1}:${letter}`)];
    const colLabels = ['∅', ...second.split('').map((letter, j) => `${j + 1}:${letter}`)];

    function table(cls) {
      return {
        title: 'longest[i][j]',
        rowLabels,
        colLabels,
        cells: longest.map((row, i) => row.map((value, j) => (filled[i][j] ? value : ''))),
        cls: cls || {}
      };
    }

    frames.push({
      note: `We want the length of the longest string whose letters appear, in order, in both first = "${first}" and second = "${second}" (gaps allowed). The table <b>longest</b> has m + 1 = ${m + 1} rows and n + 1 = ${n + 1} columns. longest[i][j] = that length for just the first i letters of first and the first j letters of second. Row 0 and column 0 are 0, because an empty beginning has nothing in common with anything. Now we fill the table row by row.`,
      table: table(),
      vars: { m, n }
    });

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cls = {};
        let note;
        if (first[i - 1] === second[j - 1]) {
          longest[i][j] = longest[i - 1][j - 1] + 1;
          cls[`${i - 1},${j - 1}`] = 'cmp';
          note = `Compare "${first.slice(0, i)}" with "${second.slice(0, j)}". Their last letters, first[${i - 1}] = '${first[i - 1]}' and second[${j - 1}] = '${second[j - 1]}', match, so they can end a common subsequence. Take the answer without both letters (up-left, longest[${i - 1}][${j - 1}] = ${longest[i - 1][j - 1]}) and add 1: longest[${i}][${j}] = ${longest[i][j]}.`;
        } else {
          const up = longest[i - 1][j], left = longest[i][j - 1];
          longest[i][j] = Math.max(up, left);
          cls[`${i - 1},${j}`] = 'cmp';
          cls[`${i},${j - 1}`] = 'cmp';
          note = `Compare "${first.slice(0, i)}" with "${second.slice(0, j)}". Their last letters, first[${i - 1}] = '${first[i - 1]}' and second[${j - 1}] = '${second[j - 1]}', differ, so at least one of them is not used. Drop the '${first[i - 1]}' (up: ${up}) or drop the '${second[j - 1]}' (left: ${left}), and keep the bigger: longest[${i}][${j}] = ${longest[i][j]}.`;
        }
        filled[i][j] = true;
        cls[`${i},${j}`] = 'cur';
        frames.push({ note, table: table(cls), vars: { i, j, 'first[i - 1]': first[i - 1], 'second[j - 1]': second[j - 1], 'longest[i][j]': longest[i][j] } });
      }
    }

    // walk back from the bottom-right corner to recover one LCS
    const cls = {};
    let i = m, j = n;
    const picked = [];
    while (i > 0 && j > 0) {
      if (first[i - 1] === second[j - 1]) {
        cls[`${i},${j}`] = 'ans';
        picked.push(first[i - 1]);
        i--; j--;
      } else if (longest[i - 1][j] >= longest[i][j - 1]) {
        cls[`${i},${j}`] = 'win';
        i--;
      } else {
        cls[`${i},${j}`] = 'win';
        j--;
      }
    }
    const word = picked.reverse().join('');
    frames.push({
      note: `The bottom-right cell longest[${m}][${n}] covers both whole strings, so it holds the answer: <b>${longest[m][n]}</b>. Walking back from it (teal path, green = matches) spells one longest common subsequence: "${word || '(empty)'}".`,
      table: table(cls),
      vars: { 'longest[m][n]': longest[m][n], 'one LCS': word || '-' },
      done: true,
      result: String(longest[m][n])
    });
    return frames;
  }
});
