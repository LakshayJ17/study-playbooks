TRACE.register('palindrome-check', {
  inputs: [
    { id: 'line', label: 'line (the sentence)', value: 'A man, a plan, a canal: Panama' }
  ],
  run(inp, T) {
    const line = String(inp.line == null ? '' : inp.line).replace(/[\r\n]+/g, ' ');
    T.check(line.length > 0, 'Type a line first.');
    T.check(line.length <= 36, 'Use 36 characters or fewer so the steps stay readable.');
    const isAlnum = character => /[A-Za-z0-9]/.test(character);
    const shown = line.split('').map(character => (character === ' ' ? '·' : character));
    const frames = [];
    const skipped = {}, matched = {};

    function arr(left, right, extra) {
      const cls = {};
      for (const j in skipped) cls[j] = 'dim';
      for (const j in matched) cls[j] = 'ok';
      Object.assign(cls, extra || {});
      const ptrs = {};
      if (left === right) ptrs[left] = 'L R';
      else { if (left < line.length) ptrs[left] = 'L'; if (right >= 0) ptrs[right] = 'R'; }
      return [{ label: 'line (· = space, L = left, R = right)', values: shown, cls, ptrs }];
    }

    let left = 0, right = line.length - 1;
    frames.push({
      note: `Does this line read the same forwards and backwards, if we ignore case and everything that is not a letter or digit? Put left on the first character (position 0) and right on the last (position ${right}). Spaces and signs will be stepped over, and letters are compared as small letters.`,
      arrays: arr(left, right, { [left]: 'cur', [right]: 'cur' }),
      vars: { left, right }
    });

    while (left < right) {
      const leftChar = line[left], rightChar = line[right];
      if (!isAlnum(leftChar)) {
        skipped[left] = true;
        const what = leftChar === ' ' ? 'a space' : `'${leftChar}'`;
        left++;
        frames.push({ note: `The character at left is ${what}, not a letter or digit, so it is ignored. Only left moves, one step right, to ${left}; right waits.`, arrays: arr(left, right, { [left]: 'cur', [right]: 'cur' }), vars: { left, right } });
      } else if (!isAlnum(rightChar)) {
        skipped[right] = true;
        const what = rightChar === ' ' ? 'a space' : `'${rightChar}'`;
        right--;
        frames.push({ note: `The character at right is ${what}, not a letter or digit, so it is ignored. Only right moves, one step left, to ${right}; left waits.`, arrays: arr(left, right, { [left]: 'cur', [right]: 'cur' }), vars: { left, right } });
      } else if (leftChar.toLowerCase() !== rightChar.toLowerCase()) {
        frames.push({
          note: `Compare position ${left} ('${leftChar}') with position ${right} ('${rightChar}'). As small letters they are '${leftChar.toLowerCase()}' and '${rightChar.toLowerCase()}': different. A line that reads the same both ways cannot have two different characters here, so print NO and stop.`,
          arrays: arr(left, right, { [left]: 'bad', [right]: 'bad' }),
          vars: { left, right },
          done: true,
          result: 'NO'
        });
        return frames;
      } else {
        matched[left] = true; matched[right] = true;
        const note = `Compare position ${left} ('${leftChar}') with position ${right} ('${rightChar}'). As small letters both are '${leftChar.toLowerCase()}': a match. Move both inwards to the next pair.`;
        left++; right--;
        frames.push({ note, arrays: arr(left, right, left <= right ? { [left]: 'cur', [right]: 'cur' } : {}), vars: { left, right } });
      }
    }

    frames.push({
      note: left === right
        ? `left and right meet at position ${left}. A middle character has nothing to be compared with, so every pair matched: print YES.`
        : `left (${left}) has passed right (${right}). Every pair matched, so the line reads the same both ways: print YES.`,
      arrays: arr(left, right),
      vars: { left, right },
      done: true,
      result: 'YES'
    });
    return frames;
  }
});
