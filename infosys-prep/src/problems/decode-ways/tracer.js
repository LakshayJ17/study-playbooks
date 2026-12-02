TRACE.register('decode-ways', {
  inputs: [
    { id: 'digits', label: 'digits (the coded message)', value: '1226' }
  ],
  run(inp, T) {
    const text = T.str(inp.digits);
    T.check(text.length > 0, 'Type a string of digits first.');
    T.check(/^[0-9]+$/.test(text), 'Use only the digits 0 to 9, with no spaces.');
    T.check(text.length <= 12, 'Use 12 digits or fewer so the steps stay readable.');

    const MOD = 1000000007;
    const n = text.length;
    const digits = text.split('');
    const ways = Array(n + 1).fill(null);   // null = not filled yet
    ways[0] = 1;
    const frames = [];
    const cols = T.range(n + 1).map(String);
    function table(cls) {
      return { title: 'ways[i] = ways to read the first i digits', rowLabels: ['ways'], colLabels: cols, cells: [ways.map(count => (count === null ? '' : count))], cls: cls || {} };
    }
    const letter = number => String.fromCharCode(64 + number);   // 1 -> A, 26 -> Z
    const readingsOf = k => (k === 0 ? 'it can follow the one empty start, "nothing read yet"' : `every reading of the first ${k} digit${k === 1 ? '' : 's'} can end with it`);
    const ordinal = k => k + (k % 10 === 1 && k % 100 !== 11 ? 'st' : k % 10 === 2 && k % 100 !== 12 ? 'nd' : k % 10 === 3 && k % 100 !== 13 ? 'rd' : 'th');

    frames.push({
      note: `The coded message is ${text}. A letter is one digit from 1 to 9 (A to I), or two digits from 10 to 26 (J to Z). We count the ways to cut the digits into letters. ways[i] will hold the ways to read the first i digits. ways[0] = 1: before any digit there is exactly one way, "nothing read yet". For each i, the last letter is either the last digit alone, or the last two digits together.`,
      arrays: [{ label: 'digits', values: [...digits] }],
      table: table({ '0,0': 'ok' }),
      vars: { n, i: 0 }
    });

    for (let i = 1; i <= n; i++) {
      // step 1: the last letter uses one digit
      const digit = text[i - 1];
      ways[i] = 0;
      let note1;
      if (digit !== '0') {
        ways[i] = ways[i - 1];
        note1 = `First ${i} digit${i === 1 ? '' : 's'} (i = ${i}). Can the last letter be one digit? The ${ordinal(i)} digit is '${digit}' (digits[${i - 1}]), which is a letter on its own (${letter(Number(digit))}). So ${readingsOf(i - 1)}: ways[${i}] = ways[${i - 1}] = ${ways[i - 1]}.`;
      } else {
        note1 = `First ${i} digits (i = ${i}). Can the last letter be one digit? The ${ordinal(i)} digit is '0' (digits[${i - 1}]), and 0 alone is no letter (letters start at A = 1). So this adds nothing: ways[${i}] = 0 for now.`;
      }
      frames.push({
        note: note1,
        arrays: [{ label: 'digits', values: [...digits], cls: { [i - 1]: digit !== '0' ? 'ok' : 'bad' }, ptrs: { [i - 1]: 'i-1' } }],
        table: table({ ['0,' + i]: 'cur', ['0,' + (i - 1)]: 'cmp' }),
        vars: { i, 'ways[i]': ways[i] }
      });

      // step 2: the last letter uses two digits
      if (i >= 2) {
        const pair = Number(text.slice(i - 2, i));
        const fits = pair >= 10 && pair <= 26;
        let note2;
        if (fits) {
          const before = ways[i];
          ways[i] = (ways[i] + ways[i - 2]) % MOD;
          note2 = `Can the last letter be two digits? The last two digits make ${text.slice(i - 2, i)}, which is between 10 and 26, a letter (${letter(pair)}). So ${readingsOf(i - 2)}. Add ways[${i - 2}] = ${ways[i - 2]}: ways[${i}] = ${before} + ${ways[i - 2]} = <b>${ways[i]}</b>.`;
        } else {
          const why = text[i - 2] === '0' ? `a piece cannot start with 0` : `${pair} is bigger than 26`;
          note2 = `Can the last letter be two digits? The last two digits make ${text.slice(i - 2, i)}, which is not a letter: ${why}. Nothing to add, so ways[${i}] stays <b>${ways[i]}</b>.`;
        }
        frames.push({
          note: note2,
          arrays: [{ label: 'digits', values: [...digits], cls: { [i - 2]: fits ? 'ok' : 'bad', [i - 1]: fits ? 'ok' : 'bad' }, ptrs: { [i - 2]: 'i-2', [i - 1]: 'i-1' } }],
          table: table(Object.assign({ ['0,' + i]: 'cur' }, fits ? { ['0,' + (i - 2)]: 'cmp' } : {})),
          vars: { i, pair, 'ways[i]': ways[i] }
        });
      }
    }

    frames.push({
      note: ways[n]
        ? `ways[${n}] = ${ways[n]}: the whole string "${text}" can be read in ${ways[n]} way${ways[n] === 1 ? '' : 's'}.`
        : `ways[${n}] = 0: "${text}" cannot be read at all. Some 0 cannot join the digit in front of it to make 10 or 20.`,
      arrays: [{ label: 'digits', values: [...digits] }],
      table: table({ ['0,' + n]: ways[n] ? 'ans' : 'bad' }),
      vars: { 'ways[n]': ways[n] },
      done: true,
      result: String(ways[n])
    });
    return frames;
  }
});
