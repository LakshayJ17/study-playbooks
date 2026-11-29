TRACE.register('decode-ways', {
  inputs: [
    { id: 's', label: 's (the digit string)', value: '1226' }
  ],
  run(inp, T) {
    const s = T.str(inp.s);
    T.check(s.length > 0, 'Type a string of digits first.');
    T.check(/^[0-9]+$/.test(s), 'Use only the digits 0 to 9, with no spaces.');
    T.check(s.length <= 12, 'Use 12 digits or fewer so the steps stay readable.');

    const MOD = 1000000007;
    const n = s.length;
    const digits = s.split('');
    const dp = Array(n + 1).fill(null);   // null = not filled yet
    dp[0] = 1;
    const frames = [];
    const cols = T.range(n + 1).map(String);
    function table(cls) {
      return { title: 'dp[i] = ways to decode the first i digits', rowLabels: ['dp'], colLabels: cols, cells: [dp.map(v => (v === null ? '' : v))], cls: cls || {} };
    }
    const letter = x => String.fromCharCode(64 + x);   // 1 -> A, 26 -> Z

    frames.push({
      note: `dp[i] counts the ways to decode the first i digits of <code>s</code>. dp[0] = 1: before any digit there is exactly one way, "decode nothing". For each i, the last letter uses either the last digit alone, or the last two digits together.`,
      arrays: [{ label: 's (digits)', values: [...digits] }],
      table: table({ '0,0': 'ok' }),
      vars: { n, i: 0 }
    });

    for (let i = 1; i <= n; i++) {
      // step 1: the last letter uses one digit
      const d = s[i - 1];
      dp[i] = 0;
      let note1;
      if (d !== '0') {
        dp[i] = dp[i - 1];
        note1 = `i = ${i}: one digit. s[${i - 1}] = '${d}' is a letter on its own (${letter(Number(d))}), so every decoding of the first ${i - 1} digit${i - 1 === 1 ? '' : 's'} can end with it: dp[${i}] = dp[${i - 1}] = ${dp[i - 1]}.`;
      } else {
        note1 = `i = ${i}: one digit. s[${i - 1}] = '0' is not a letter on its own (letters start at A = 1), so this adds nothing. dp[${i}] = 0 for now.`;
      }
      frames.push({
        note: note1,
        arrays: [{ label: 's (digits)', values: [...digits], cls: { [i - 1]: d !== '0' ? 'ok' : 'bad' }, ptrs: { [i - 1]: 'i-1' } }],
        table: table({ ['0,' + i]: 'cur', ['0,' + (i - 1)]: 'cmp' }),
        vars: { i, 'dp[i]': dp[i] }
      });

      // step 2: the last letter uses two digits
      if (i >= 2) {
        const two = Number(s.slice(i - 2, i));
        const ok = two >= 10 && two <= 26;
        let note2;
        if (ok) {
          const before = dp[i];
          dp[i] = (dp[i] + dp[i - 2]) % MOD;
          note2 = `i = ${i}: two digits. two = ${s.slice(i - 2, i)} is between 10 and 26, a letter (${letter(two)}). Add dp[${i - 2}] = ${dp[i - 2]}: dp[${i}] = ${before} + ${dp[i - 2]} = <b>${dp[i]}</b>.`;
        } else {
          const why = s[i - 2] === '0' ? `it starts with 0, so it is really just ${two}` : `${two} is bigger than 26`;
          note2 = `i = ${i}: two digits. two = ${s.slice(i - 2, i)} is not a letter: ${why}. Nothing to add, so dp[${i}] stays <b>${dp[i]}</b>.`;
        }
        frames.push({
          note: note2,
          arrays: [{ label: 's (digits)', values: [...digits], cls: { [i - 2]: ok ? 'ok' : 'bad', [i - 1]: ok ? 'ok' : 'bad' }, ptrs: { [i - 2]: 'i-2', [i - 1]: 'i-1' } }],
          table: table(Object.assign({ ['0,' + i]: 'cur' }, ok ? { ['0,' + (i - 2)]: 'cmp' } : {})),
          vars: { i, two, 'dp[i]': dp[i] }
        });
      }
    }

    frames.push({
      note: dp[n]
        ? `dp[${n}] = ${dp[n]}: the whole string "${s}" can be decoded in ${dp[n]} way${dp[n] === 1 ? '' : 's'}.`
        : `dp[${n}] = 0: "${s}" cannot be decoded at all. Some 0 has no 1 or 2 in front of it.`,
      arrays: [{ label: 's (digits)', values: [...digits] }],
      table: table({ ['0,' + n]: dp[n] ? 'ans' : 'bad' }),
      vars: { 'dp[n]': dp[n] },
      done: true,
      result: String(dp[n])
    });
    return frames;
  }
});
