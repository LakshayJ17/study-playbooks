TRACE.register('remove-digit', {
  inputs: [
    { id: 'num', label: 'num (the number)', value: '1231' },
    { id: 'd', label: 'd (the digit to remove)', value: '1' }
  ],
  run(inp, T) {
    const num = T.str(inp.num);
    const d = T.str(inp.d);
    T.check(/^[1-9]+$/.test(num), 'The number should use only the digits 1 to 9.');
    T.check(num.length >= 2, 'The number needs at least 2 digits.');
    T.check(num.length <= 14, 'Use 14 digits or fewer so the steps stay readable.');
    T.check(/^[1-9]$/.test(d), 'The digit to remove should be one digit from 1 to 9.');
    T.check(num.includes(d), `The digit ${d} does not appear in ${num}.`);

    const digits = num.split('');
    const frames = [];
    frames.push({
      note: `We scan num from left to right, looking for a ${d} whose next digit is bigger than ${d}. Removing that one lets the bigger digit move into a more valuable place. remove_at (Java: removeAt) starts at -1: no position chosen yet.`,
      arrays: [{ label: 'num', values: [...digits] }],
      vars: { d, remove_at: -1 }
    });

    let removeAt = -1;
    for (let i = 0; i < digits.length; i++) {
      if (digits[i] !== d) {
        frames.push({
          note: `num[${i}] is ${digits[i]}, not ${d}. Move on.`,
          arrays: [{ label: 'num', values: [...digits], cls: { [i]: 'dim' }, ptrs: { [i]: 'i' } }],
          vars: { i, 'num[i]': digits[i], remove_at: removeAt }
        });
        continue;
      }
      removeAt = i;
      const hasNext = i + 1 < digits.length;
      if (hasNext && digits[i + 1] > d) {
        frames.push({
          note: `num[${i}] is a ${d}, so remove_at = ${i}. The next digit num[${i + 1}] = ${digits[i + 1]} is bigger. Removing this ${d} lets ${digits[i + 1]} move up. This is the best choice, so we stop.`,
          arrays: [{ label: 'num', values: [...digits], cls: { [i]: 'bad', [i + 1]: 'ok' }, ptrs: { [i]: 'i' } }],
          vars: { i, 'num[i]': digits[i], 'num[i+1]': digits[i + 1], remove_at: i }
        });
        break;
      }
      frames.push({
        note: hasNext
          ? `num[${i}] is a ${d}, so remove_at = ${i} (the latest ${d} so far, our fallback). The next digit num[${i + 1}] = ${digits[i + 1]} is not bigger, so keep scanning.`
          : `num[${i}] is a ${d} at the very end, so remove_at = ${i}. There is no next digit to check.`,
        arrays: [{ label: 'num', values: [...digits], cls: Object.assign({ [i]: 'cur' }, hasNext ? { [i + 1]: 'cmp' } : {}), ptrs: { [i]: 'i' } }],
        vars: hasNext ? { i, 'num[i]': digits[i], 'num[i+1]': digits[i + 1], remove_at: i } : { i, 'num[i]': digits[i], remove_at: i }
      });
    }

    const result = num.slice(0, removeAt) + num.slice(removeAt + 1);
    frames.push({
      note: `Remove position remove_at = ${removeAt}: num[:${removeAt}] + num[${removeAt + 1}:] = <b>${result}</b>.`,
      done: true,
      result,
      arrays: [{ label: 'num[:remove_at] + num[remove_at + 1:]', values: result.split(''), cls: Object.fromEntries(result.split('').map((_, k) => [k, 'ans'])) }],
      vars: { remove_at: removeAt }
    });
    return frames;
  }
});
