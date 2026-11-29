TRACE.register('two-pointers', {
  inputs: [
    { id: 'nums', label: 'a (sorted numbers)', value: '1 2 4 7 11 15' },
    { id: 'target', label: 'target (the sum we want)', value: '15' }
  ],
  run(inp, T) {
    const a = T.ints(inp.nums, 'Sorted numbers');
    const target = T.int(inp.target, 'Target sum');
    T.check(a.length >= 2, 'Give at least 2 numbers.');
    T.check(a.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');
    for (let i = 1; i < a.length; i++) {
      T.check(a[i - 1] <= a[i], 'The numbers must be sorted from smallest to largest. Two pointers only works on sorted data.');
    }

    const frames = [];
    let L = 0, R = a.length - 1;
    const dropped = {};
    const view = (extra) => Object.assign({}, dropped, extra);

    frames.push({
      note: `L starts at the smallest number (${a[L]}), R at the largest (${a[R]}). We want two numbers that add up to ${target}.`,
      arrays: [{ label: 'a', values: [...a], cls: view({ [L]: 'cur', [R]: 'cur' }), ptrs: { [L]: 'L', [R]: 'R' } }],
      vars: { L, R, target }
    });

    let found = null;
    while (L < R) {
      const s = a[L] + a[R];
      if (s === target) {
        found = [L, R];
        frames.push({
          note: `s = a[L] + a[R] = ${a[L]} + ${a[R]} = ${s}. That is exactly the target, so we found the pair.`,
          arrays: [{ label: 'a', values: [...a], cls: view({ [L]: 'ans', [R]: 'ans' }), ptrs: { [L]: 'L', [R]: 'R' } }],
          vars: { L, R, s, target }
        });
        break;
      }
      if (s > target) {
        frames.push({
          note: `s = a[L] + a[R] = ${a[L]} + ${a[R]} = ${s}, which is bigger than ${target}. Even the smallest partner is too much for ${a[R]}, so ${a[R]} can never be part of the answer. Move R one step left.`,
          arrays: [{ label: 'a', values: [...a], cls: view({ [L]: 'cmp', [R]: 'bad' }), ptrs: { [L]: 'L', [R]: 'R' } }],
          vars: { L, R, s, target }
        });
        dropped[R] = 'dim';
        R--;
      } else {
        frames.push({
          note: `s = a[L] + a[R] = ${a[L]} + ${a[R]} = ${s}, which is smaller than ${target}. Even the largest partner is not enough for ${a[L]}, so ${a[L]} can never be part of the answer. Move L one step right.`,
          arrays: [{ label: 'a', values: [...a], cls: view({ [L]: 'bad', [R]: 'cmp' }), ptrs: { [L]: 'L', [R]: 'R' } }],
          vars: { L, R, s, target }
        });
        dropped[L] = 'dim';
        L++;
      }
      if (L < R) {
        frames.push({
          note: `Now L points at ${a[L]} and R points at ${a[R]}. Grey cells are ruled out for good.`,
          arrays: [{ label: 'a', values: [...a], cls: view({ [L]: 'cur', [R]: 'cur' }), ptrs: { [L]: 'L', [R]: 'R' } }],
          vars: { L, R, target }
        });
      }
    }

    if (found) {
      frames.push({
        note: `Answer: indices ${found[0]} and ${found[1]} (values ${a[found[0]]} and ${a[found[1]]}). We needed only one pass, never a double loop.`,
        arrays: [{ label: 'a', values: [...a], cls: view({ [found[0]]: 'ans', [found[1]]: 'ans' }), ptrs: { [found[0]]: 'L', [found[1]]: 'R' } }],
        vars: { L: found[0], R: found[1] },
        done: true,
        result: `${found[0]} ${found[1]}`
      });
    } else {
      frames.push({
        note: `L and R met, and every number was ruled out. No pair adds up to ${target}.`,
        arrays: [{ label: 'a', values: [...a], cls: Object.fromEntries(a.map((_, k) => [k, 'dim'])) }],
        vars: { target },
        done: true,
        result: '-1'
      });
    }
    return frames;
  }
});
