TRACE.register('wine', {
  inputs: [
    { id: 'a', label: 'a (houses: + buy, - sell)', value: '5 -4 1 -3 1' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'a');
    T.check(a.length <= 12, 'Use 12 houses or fewer so the steps stay readable.');
    T.check(a.reduce((s, x) => s + x, 0) === 0, 'Buying and selling must balance: the numbers should add up to 0.');

    const frames = [];
    const carries = [];
    frames.push({
      note: 'Positive means the house wants to buy, negative means it sells. We walk left to right, taking each value x from a, and keep a running total called carry. carry = 0 and work = 0 at the start.',
      arrays: [{ label: 'a (houses)', values: [...a] }],
      vars: { carry: 0, work: 0 }
    });

    let carry = 0, work = 0;
    for (let i = 0; i < a.length; i++) {
      carry += a[i];
      carries.push(carry);
      const cls = {};
      for (let k = 0; k <= i; k++) cls[k] = 'win';
      cls[i] = 'cur';
      let note;
      if (i === a.length - 1) {
        note = `Last house, x = ${a[i]}. carry becomes ${carry}, which must be 0 because buying and selling balance. There is no gap after it, and work += |0| adds nothing.`;
      } else if (carry > 0) {
        note = `x = ${a[i]}: carry = ${carry}. The houses on the left (teal) still need ${carry} bottle${carry === 1 ? '' : 's'}, so ${carry} must cross the gap after house ${i}, coming from the right. work += |carry| = ${carry}, so work = ${work + carry}.`;
      } else if (carry < 0) {
        note = `x = ${a[i]}: carry = ${carry}. The left side has ${-carry} extra bottle${carry === -1 ? '' : 's'}, so ${-carry} must cross the gap after house ${i}, going right. work += |carry| = ${-carry}, so work = ${work - carry}.`;
      } else {
        note = `x = ${a[i]}: carry = 0. The left side is balanced, so nothing crosses the gap after house ${i}.`;
      }
      work += Math.abs(carry);
      frames.push({
        note,
        arrays: [
          { label: 'a (houses)', values: [...a], cls, ptrs: { [i]: 'x' } },
          { label: 'carry after each house', values: [...carries], cls: { [i]: 'cur' } }
        ],
        vars: { x: a[i], carry, work }
      });
    }

    frames.push({
      note: `Add up the bottles crossing every gap: work = ${carries.slice(0, -1).map(Math.abs).join(' + ') || '0'} = ${work}.`,
      done: true,
      result: String(work),
      arrays: [{ label: 'carry after each house', values: [...carries] }],
      vars: { work }
    });
    return frames;
  }
});
