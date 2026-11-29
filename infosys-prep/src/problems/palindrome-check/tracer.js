TRACE.register('palindrome-check', {
  inputs: [
    { id: 's', label: 's (the line)', value: 'A man, a plan, a canal: Panama' }
  ],
  run(inp, T) {
    const s = String(inp.s == null ? '' : inp.s).replace(/[\r\n]+/g, ' ');
    T.check(s.length > 0, 'Type a line first.');
    T.check(s.length <= 36, 'Use 36 characters or fewer so the steps stay readable.');
    const isAlnum = c => /[A-Za-z0-9]/.test(c);
    const show = s.split('').map(c => (c === ' ' ? '·' : c));
    const frames = [];
    const skipped = {}, matched = {};

    function arr(lo, hi, extra) {
      const cls = {};
      for (const j in skipped) cls[j] = 'dim';
      for (const j in matched) cls[j] = 'ok';
      Object.assign(cls, extra || {});
      const ptrs = {};
      if (lo === hi) ptrs[lo] = 'lo hi';
      else { if (lo < s.length) ptrs[lo] = 'lo'; if (hi >= 0) ptrs[hi] = 'hi'; }
      return [{ label: 's (· = space)', values: show, cls, ptrs }];
    }

    let lo = 0, hi = s.length - 1;
    frames.push({
      note: `Put lo on the first character (place 0) and hi on the last (place ${hi}). Spaces and signs will be skipped; letters are compared ignoring case.`,
      arrays: arr(lo, hi, { [lo]: 'cur', [hi]: 'cur' }),
      vars: { lo, hi }
    });

    while (lo < hi) {
      const a = s[lo], b = s[hi];
      if (!isAlnum(a)) {
        skipped[lo] = true;
        const shown = a === ' ' ? 'a space' : `'${a}'`;
        lo++;
        frames.push({ note: `s[lo] is ${shown}, not a letter or digit. Skip it: lo moves right to ${lo}.`, arrays: arr(lo, hi, { [lo]: 'cur', [hi]: 'cur' }), vars: { lo, hi } });
      } else if (!isAlnum(b)) {
        skipped[hi] = true;
        const shown = b === ' ' ? 'a space' : `'${b}'`;
        hi--;
        frames.push({ note: `s[hi] is ${shown}, not a letter or digit. Skip it: hi moves left to ${hi}.`, arrays: arr(lo, hi, { [lo]: 'cur', [hi]: 'cur' }), vars: { lo, hi } });
      } else if (a.toLowerCase() !== b.toLowerCase()) {
        frames.push({
          note: `Compare s[${lo}] = '${a}' with s[${hi}] = '${b}'. In lower case they are '${a.toLowerCase()}' and '${b.toLowerCase()}': different. A mirror image cannot have two different characters here, so print NO and stop.`,
          arrays: arr(lo, hi, { [lo]: 'bad', [hi]: 'bad' }),
          vars: { lo, hi },
          done: true,
          result: 'NO'
        });
        return frames;
      } else {
        matched[lo] = true; matched[hi] = true;
        const note = `Compare s[${lo}] = '${a}' with s[${hi}] = '${b}'. In lower case both are '${a.toLowerCase()}': a match. Move both inwards.`;
        lo++; hi--;
        frames.push({ note, arrays: arr(lo, hi, lo <= hi ? { [lo]: 'cur', [hi]: 'cur' } : {}), vars: { lo, hi } });
      }
    }

    frames.push({
      note: lo === hi
        ? `lo and hi meet at place ${lo}. A middle character has nothing to be compared with, so every pair matched: print YES.`
        : `lo (${lo}) has passed hi (${hi}). Every pair matched, so the line reads the same both ways: print YES.`,
      arrays: arr(lo, hi),
      vars: { lo, hi },
      done: true,
      result: 'YES'
    });
    return frames;
  }
});
