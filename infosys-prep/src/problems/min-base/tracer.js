TRACE.register('min-base', {
  inputs: [
    { id: 'number', label: 'number (M in the statement)', value: '41' }
  ],
  run(inp, T) {
    const number = T.int(inp.number, 'number');
    T.check(number >= 1 && number <= 3000, 'Use a number from 1 to 3000 here so the steps stay short. The real code handles up to 10^12.');
    const frames = [];
    const digitsOf = (value, base) => { const digits = []; while (value > 0) { digits.unshift(value % base); value = Math.floor(value / base); } return digits; };

    if (number <= 2) {
      const answer = number + 1;
      frames.push({
        note: number === 1 ? 'The number 1 is the single digit "1" in base 2. One digit already counts as identical digits.' : 'The number 2 is "1 0" in base 2 (the digits differ), but the single digit "2" in base 3.',
        arrays: [{ label: `${number} in base ${answer}`, values: digitsOf(number, answer), cls: { 0: 'ans' } }],
        done: true, result: String(answer), vars: { number }
      });
      return frames;
    }

    frames.push({
      note: `Part 1: try every small base, where base &times; base &le; ${number}: base = 2 to ${Math.floor(Math.sqrt(number))}. In these bases ${number} has 3 or more digits, so all_same(number, base) checks the digits one by one.`,
      vars: { number, base: 2 }
    });

    for (let base = 2; base * base <= number; base++) {
      const digits = digitsOf(number, base);
      const same = digits.every(digit => digit === digits[0]);
      const cls = {};
      digits.forEach((digit, i) => { cls[i] = same ? 'ok' : (digit === digits[0] ? 'win' : 'bad'); });
      frames.push({
        note: `base = ${base}: ${number} is written with the digits ${digits.join(' ')}. ` + (same ? 'All digits match. Found it.' : 'The digits differ, so all_same is false.'),
        arrays: [{ label: `${number} in base ${base}`, values: digits, cls }],
        vars: { number, base }
      });
      if (same) {
        frames.push({ note: `all_same(${number}, ${base}) is true, so the code prints base = <b>${base}</b> and stops.`, done: true, result: String(base), vars: { number, base } });
        return frames;
      }
    }

    frames.push({
      note: `No small base worked. Part 2: in every bigger base ${number} has only 2 digits. Two equal digits "digit digit" mean ${number} = digit &times; (base + 1). So we try each digit that divides ${number}, with digit &times; digit &le; ${number}. Each gives base = ${number} / digit &minus; 1, allowed only if base &gt; digit. We start with best = ${number} &minus; 1 = ${number - 1}.`,
      vars: { number, best: number - 1 }
    });
    let best = number - 1;
    for (let digit = 1; digit * digit <= number; digit++) {
      if (number % digit !== 0) continue;
      const base = number / digit - 1;
      const ok = base > digit;
      if (ok && base < best) best = base;
      frames.push({
        note: `digit = ${digit} divides ${number}. base = ${number} / ${digit} &minus; 1 = ${base}. ` + (ok ? `base &gt; digit, so "${digit} ${digit}" in base ${base} is allowed, and best = ${best}.` : `base is not bigger than the digit ${digit}, so this base is not allowed.`),
        arrays: ok ? [{ label: `${number} in base ${base}`, values: [digit, digit], cls: { 0: 'ok', 1: 'ok' } }] : undefined,
        vars: { digit, base, best }
      });
    }
    frames.push({
      note: `The loop ends when digit &times; digit &gt; ${number}. The code prints best = <b>${best}</b>: in base ${best}, ${number} is written with the digits ${digitsOf(number, best).join(' ')}.`,
      arrays: [{ label: `${number} in base ${best}`, values: digitsOf(number, best), cls: { 0: 'ans', 1: 'ans' } }],
      done: true, result: String(best), vars: { best }
    });
    return frames;
  }
});
