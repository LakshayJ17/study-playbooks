TRACE.register('lcs', {
  inputs: [
    { id: 's', label: 's (first string, rows)', value: 'ABCBDAB' },
    { id: 't', label: 't (second string, columns)', value: 'BDCAB' }
  ],
  run(inp, T) {
    const s = T.str(inp.s), t = T.str(inp.t);
    T.check(s.length > 0 && t.length > 0, 'Type both strings.');
    T.check(!/\s/.test(s) && !/\s/.test(t), 'Use strings without spaces.');
    T.check(s.length <= 8 && t.length <= 8, 'Keep each string at 8 characters or fewer so the table fits.');

    const m = s.length, n = t.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    const filled = Array.from({ length: m + 1 }, (_, i) => Array(n + 1).fill(i === 0));
    for (let i = 0; i <= m; i++) filled[i][0] = true;
    const frames = [];
    const rowLabels = ['∅', ...s.split('').map((c, i) => `${i + 1}:${c}`)];
    const colLabels = ['∅', ...t.split('').map((c, j) => `${j + 1}:${c}`)];

    function table(cls) {
      return {
        title: 'dp[i][j]',
        rowLabels,
        colLabels,
        cells: dp.map((row, i) => row.map((v, j) => (filled[i][j] ? v : ''))),
        cls: cls || {}
      };
    }

    frames.push({
      note: `dp has m + 1 = ${m + 1} rows and n + 1 = ${n + 1} columns. Row i stands for the first i characters of s = "${s}", column j for the first j characters of t = "${t}". Row 0 and column 0 are 0, because an empty string has nothing in common with anything. Now fill the table row by row.`,
      table: table(),
      vars: { m, n }
    });

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cls = {};
        let note;
        if (s[i - 1] === t[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1] + 1;
          cls[`${i - 1},${j - 1}`] = 'cmp';
          note = `i = ${i}, j = ${j}: s[${i - 1}] = '${s[i - 1]}' and t[${j - 1}] = '${t[j - 1]}' match. Take the diagonal dp[${i - 1}][${j - 1}] = ${dp[i - 1][j - 1]} and add 1: dp[${i}][${j}] = ${dp[i][j]}.`;
        } else {
          const up = dp[i - 1][j], left = dp[i][j - 1];
          dp[i][j] = Math.max(up, left);
          cls[`${i - 1},${j}`] = 'cmp';
          cls[`${i},${j - 1}`] = 'cmp';
          note = `i = ${i}, j = ${j}: s[${i - 1}] = '${s[i - 1]}' and t[${j - 1}] = '${t[j - 1]}' differ. Take the bigger of up dp[${i - 1}][${j}] = ${up} and left dp[${i}][${j - 1}] = ${left}: dp[${i}][${j}] = ${dp[i][j]}.`;
        }
        filled[i][j] = true;
        cls[`${i},${j}`] = 'cur';
        frames.push({ note, table: table(cls), vars: { i, j, 's[i - 1]': s[i - 1], 't[j - 1]': t[j - 1], 'dp[i][j]': dp[i][j] } });
      }
    }

    // walk back from the bottom-right corner to recover one LCS
    const cls = {};
    let i = m, j = n;
    const picked = [];
    while (i > 0 && j > 0) {
      if (s[i - 1] === t[j - 1]) {
        cls[`${i},${j}`] = 'ans';
        picked.push(s[i - 1]);
        i--; j--;
      } else if (dp[i - 1][j] >= dp[i][j - 1]) {
        cls[`${i},${j}`] = 'win';
        i--;
      } else {
        cls[`${i},${j}`] = 'win';
        j--;
      }
    }
    const word = picked.reverse().join('');
    frames.push({
      note: `The bottom-right cell dp[m][n] = dp[${m}][${n}] holds the answer: ${dp[m][n]}. Walking back from it (teal path, green = matches) spells one longest common subsequence: "${word || '(empty)'}".`,
      table: table(cls),
      vars: { 'dp[m][n]': dp[m][n], 'one LCS': word || '-' },
      done: true,
      result: String(dp[m][n])
    });
    return frames;
  }
});
