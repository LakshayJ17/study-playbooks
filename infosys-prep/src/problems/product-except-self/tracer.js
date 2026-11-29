TRACE.register('product-except-self', {
  inputs: [
    { id: 'a', label: 'a (the numbers)', value: '2 3 4 5' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'a');
    T.check(a.length >= 2, 'Type at least 2 numbers.');
    T.check(a.length <= 8, 'Use 8 numbers or fewer so the steps stay readable.');
    T.check(a.every(v => Math.abs(v) <= 30), 'Use numbers from -30 to 30, as in the limits.');

    const n = a.length;
    const frames = [];
    const left = new Array(n).fill(1);
    const right = new Array(n).fill(1);
    const ans = new Array(n).fill(null);
    const blank = arr => arr.map(v => (v === null ? '' : v));

    function rows(o) {
      return [
        { label: 'a', values: [...a], cls: o.a || {}, ptrs: o.i != null ? { [o.i]: 'i' } : {} },
        { label: 'left (product before i)', values: o.showLeft ? [...left] : blank(new Array(n).fill(null)), cls: o.l || {} },
        { label: 'right (product after i)', values: o.showRight ? [...right] : blank(new Array(n).fill(null)), cls: o.r || {} },
        { label: 'ans', values: blank(ans), cls: o.ans || {} }
      ];
    }

    frames.push({
      note: `For each place i we want (product of everything before i) &times; (product of everything after i). left[0] = 1, because nothing is before place 0.`,
      arrays: rows({ showLeft: true, showRight: false, l: { 0: 'ok' } }).map((r, k) => (k === 1 ? Object.assign(r, { values: left.map((v, j) => (j === 0 ? v : '')) }) : r)),
      vars: { 'left[0]': 1 }
    });
    for (let i = 1; i < n; i++) {
      left[i] = left[i - 1] * a[i - 1];
      const shown = left.map((v, j) => (j <= i ? v : ''));
      const r = rows({ i, a: { [i - 1]: 'cmp' }, showLeft: true, showRight: false, l: { [i - 1]: 'cmp', [i]: 'cur' } });
      r[1].values = shown;
      frames.push({
        note: `left[${i}] = left[${i - 1}] &times; a[${i - 1}] = ${left[i - 1]} &times; ${a[i - 1]} = <b>${left[i]}</b>. That is the product of a[0..${i - 1}].`,
        arrays: r,
        vars: { i, [`left[${i}]`]: left[i] }
      });
    }

    {
      const r = rows({ showLeft: true, showRight: false, r: { [n - 1]: 'ok' } });
      r[2].values = right.map((v, j) => (j === n - 1 ? v : ''));
      frames.push({
        note: `Now the same from the right end. right[${n - 1}] = 1, because nothing is after the last place.`,
        arrays: r,
        vars: { [`right[${n - 1}]`]: 1 }
      });
    }
    for (let i = n - 2; i >= 0; i--) {
      right[i] = right[i + 1] * a[i + 1];
      const r = rows({ i, a: { [i + 1]: 'cmp' }, showLeft: true, showRight: true, r: { [i + 1]: 'cmp', [i]: 'cur' } });
      r[2].values = right.map((v, j) => (j >= i ? v : ''));
      frames.push({
        note: `right[${i}] = right[${i + 1}] &times; a[${i + 1}] = ${right[i + 1]} &times; ${a[i + 1]} = <b>${right[i]}</b>. That is the product of a[${i + 1}..${n - 1}].`,
        arrays: r,
        vars: { i, [`right[${i}]`]: right[i] }
      });
    }

    for (let i = 0; i < n; i++) {
      ans[i] = left[i] * right[i];
      const others = {};
      for (let j = 0; j < n; j++) others[j] = j === i ? 'dim' : 'win';
      const ansCls = {};
      for (let j = 0; j < i; j++) ansCls[j] = 'ok';
      ansCls[i] = 'cur';
      frames.push({
        note: `ans[${i}] = left[${i}] &times; right[${i}] = ${left[i]} &times; ${right[i]} = <b>${ans[i]}</b>: every number except a[${i}] = ${a[i]} (grey).`,
        arrays: rows({ i, a: others, showLeft: true, showRight: true, l: { [i]: 'cur' }, r: { [i]: 'cur' }, ans: ansCls }),
        vars: { i, [`ans[${i}]`]: ans[i] }
      });
    }

    const result = ans.join(' ');
    frames.push({
      note: `Every place is done, with no division anywhere. Print ans: <b>${result}</b>.`,
      arrays: rows({ showLeft: true, showRight: true, ans: Object.fromEntries(ans.map((_, j) => [j, 'ans'])) }),
      done: true,
      result
    });
    return frames;
  }
});
