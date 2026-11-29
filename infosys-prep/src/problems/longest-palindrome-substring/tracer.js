TRACE.register('longest-palindrome-substring', {
  inputs: [
    { id: 's', label: 's (word)', value: 'abaxyzzyxf' }
  ],
  run(inp, T) {
    const s = T.str(inp.s);
    T.check(s.length > 0, 'Type a word first.');
    T.check(!/\s/.test(s), 'Use one word without spaces.');
    T.check(s.length <= 12, 'Use 12 letters or fewer so the steps stay readable.');
    const chars = s.split('');
    const n = chars.length;
    const frames = [];
    let start = 0, best = 1;

    function look(lo, hi, ok) {
      const cls = {};
      for (let x = lo + 1; x <= hi - 1; x++) cls[x] = ok ? 'ok' : 'win';
      if (lo >= 0 && hi < n) { cls[lo] = 'bad'; cls[hi] = 'bad'; }
      const ptrs = {};
      if (lo >= 0) ptrs[lo] = 'lo';
      if (hi < n) ptrs[hi] = (hi === lo ? 'lo' : 'hi');
      return { label: 's', values: [...chars], cls, ptrs };
    }
    const bestText = () => chars.slice(start, start + best).join('');

    frames.push({
      note: `Every palindrome has a middle. It is either one letter (odd length, <code>k</code> = 0) or the gap between two letters (even length, <code>k</code> = 1). For each centre <code>c</code> we start <code>lo</code> and <code>hi</code> there and grow outwards while <code>s[lo] == s[hi]</code>. To begin, <code>best</code> = 1: the single letter '${chars[0]}'.`,
      arrays: [{ label: 's', values: [...chars] }],
      vars: { start, best, 'best piece': bestText() }
    });

    for (let c = 0; c < n; c++) {
      for (let k = 0; k < 2; k++) {
        let lo = c, hi = c + k;
        while (lo >= 0 && hi < n && chars[lo] === chars[hi]) { lo--; hi++; }
        const len = hi - lo - 1;
        const where = k === 0 ? `centre on letter ${c} ('${chars[c]}')` : (c + 1 < n ? `centre in the gap between ${c} and ${c + 1}` : `centre after the last letter`);
        const why = (lo >= 0 && hi < n) ? `stops because <code>s[${lo}]</code> = '${chars[lo]}' and <code>s[${hi}]</code> = '${chars[hi]}' differ (red)` : 'stops at the edge of the word';
        let note;
        if (len === 0) {
          note = `<code>c</code> = ${c}, <code>k</code> = 1, ${where}: ${hi < n ? `'${chars[c]}' and '${chars[c + 1]}' differ, so there is no even palindrome here.` : 'nothing to its right, so no even palindrome.'}`;
        } else if (len === 1) {
          note = `<code>c</code> = ${c}, <code>k</code> = 0, ${where}: only the letter itself; the growth ${why}. Length 1 is not longer than <code>best</code> = ${best}.`;
        } else {
          const piece = chars.slice(lo + 1, hi).join('');
          const loText = lo < 0 ? `(&minus;${-lo})` : String(lo);
          note = `<code>c</code> = ${c}, <code>k</code> = ${k}, ${where}: it grows to '${piece}' and ${why}. Length <code>hi &minus; lo &minus; 1</code> = ${hi} &minus; ${loText} &minus; 1 = ${len}.`;
          if (len > best) {
            best = len; start = lo + 1;
            note += ` That beats the old best, so <code>best</code> = ${best} and <code>start</code> = ${start}.`;
          } else if (len > 1) {
            note += ` Not longer than <code>best</code> = ${best}, so nothing changes.`;
          }
        }
        frames.push({
          note,
          arrays: [look(lo, hi, len > 1 && start === lo + 1 && best === len)],
          vars: { c, k, lo, hi, start, best, 'best piece': bestText() }
        });
      }
    }

    const fin = {};
    for (let x = 0; x < n; x++) fin[x] = (x >= start && x < start + best) ? 'ans' : 'dim';
    frames.push({
      note: `Every centre has been tried. The longest palindrome starts at <code>start</code> = ${start} and has <code>best</code> = ${best} letters: <b>${bestText()}</b>.`,
      arrays: [{ label: 's', values: [...chars], cls: fin }],
      vars: { start, best },
      done: true,
      result: bestText()
    });
    return frames;
  }
});
