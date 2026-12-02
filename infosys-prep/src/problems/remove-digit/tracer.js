TRACE.register('remove-digit', {
  inputs: [
    { id: 'number', label: 'number', value: '1231' },
    { id: 'digit', label: 'digit (the digit to remove)', value: '1' }
  ],
  run(inp, T) {
    const number = T.str(inp.number);
    const digit = T.str(inp.digit);
    T.check(/^[1-9]+$/.test(number), 'The number should use only the digits 1 to 9.');
    T.check(number.length >= 2, 'The number needs at least 2 digits.');
    T.check(number.length <= 14, 'Use 14 digits or fewer so the steps stay readable.');
    T.check(/^[1-9]$/.test(digit), 'The digit to remove should be one digit from 1 to 9.');
    T.check(number.includes(digit), `The digit ${digit} does not appear in ${number}.`);

    const digits = number.split('');
    const frames = [];
    frames.push({
      note: `The number is ${number}, and we must remove exactly one copy of the digit ${digit} so that the number left is as big as possible. We scan from left to right, looking for a ${digit} whose next digit is bigger than ${digit}. Removing that ${digit} lets the bigger digit slide one place left, where it is worth more. remove_at (Java: removeAt) is the position we will delete; it starts at -1, meaning none chosen yet.`,
      arrays: [{ label: 'number', values: [...digits] }],
      vars: { digit, remove_at: -1 }
    });

    let removeAt = -1;
    for (let i = 0; i < digits.length; i++) {
      if (digits[i] !== digit) {
        frames.push({
          note: `Position ${i} shows ${digits[i]}, not ${digit}, so it cannot be removed. Move on.`,
          arrays: [{ label: 'number', values: [...digits], cls: { [i]: 'dim' }, ptrs: { [i]: 'i' } }],
          vars: { i, 'number[i]': digits[i], remove_at: removeAt }
        });
        continue;
      }
      removeAt = i;
      const hasNext = i + 1 < digits.length;
      if (hasNext && digits[i + 1] > digit) {
        frames.push({
          note: `Position ${i} shows a ${digit}, so remove_at = ${i}. The next digit, ${digits[i + 1]}, is bigger. Removing this ${digit} lets the ${digits[i + 1]} move left. No other choice can beat that, so we stop.`,
          arrays: [{ label: 'number', values: [...digits], cls: { [i]: 'bad', [i + 1]: 'ok' }, ptrs: { [i]: 'i' } }],
          vars: { i, 'number[i]': digits[i], 'number[i+1]': digits[i + 1], remove_at: i }
        });
        break;
      }
      frames.push({
        note: hasNext
          ? `Position ${i} shows a ${digit}, so remove_at = ${i}. The next digit, ${digits[i + 1]}, is not bigger, so removing this copy would not make the number grow here. We keep scanning, but remember this copy: if no better copy comes, the last copy is the one to remove.`
          : `Position ${i} shows a ${digit} at the very end, so remove_at = ${i}. There is no next digit to check. No copy had a bigger digit after it, so we remove this last copy: a change further right costs the least.`,
        arrays: [{ label: 'number', values: [...digits], cls: Object.assign({ [i]: 'cur' }, hasNext ? { [i + 1]: 'cmp' } : {}), ptrs: { [i]: 'i' } }],
        vars: hasNext ? { i, 'number[i]': digits[i], 'number[i+1]': digits[i + 1], remove_at: i } : { i, 'number[i]': digits[i], remove_at: i }
      });
    }

    const result = number.slice(0, removeAt) + number.slice(removeAt + 1);
    frames.push({
      note: `Delete the digit at position remove_at = ${removeAt}. The part before it plus the part after it gives <b>${result}</b>.`,
      done: true,
      result,
      arrays: [{ label: 'number without position remove_at', values: result.split(''), cls: Object.fromEntries(result.split('').map((_, pos) => [pos, 'ans'])) }],
      vars: { remove_at: removeAt }
    });
    return frames;
  }
});
