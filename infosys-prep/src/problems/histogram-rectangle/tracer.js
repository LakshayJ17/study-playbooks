TRACE.register('histogram-rectangle', {
  inputs: [
    { id: 'h', label: 'h (bar heights)', value: '2 4 3 5 1 3' }
  ],
  run(inp, T) {
    const h = T.ints(inp.h, 'Bar heights');
    T.check(h.length <= 10, 'Use 10 bars or fewer so the steps stay readable.');
    T.check(h.every(x => x >= 0), 'Heights cannot be negative.');
    T.check(h.every(x => x <= 1000000), 'Keep each height at most 1,000,000 so the numbers stay readable.');

    const n = h.length;
    const left = Array(n).fill('?');
    const right = Array(n).fill('?');
    const area = Array(n).fill('?');
    const frames = [];
    let stack = [];
    let best = 0;

    // build one frame: heights row (with colours), the three answer rows, and the stack
    function snap(note, opts) {
      const o = opts || {};
      const cls = {};
      stack.forEach(k => { cls[k] = 'win'; });
      Object.assign(cls, o.cls || {});
      if (o.i != null) cls[o.i] = 'cur';
      const heights = { label: 'h (heights)', values: [...h], cls };
      if (o.i != null) heights.ptrs = { [o.i]: 'i' };
      const fill = (arr, mark) => {
        const c = {};
        arr.forEach((v, k) => { if (v !== '?') c[k] = 'ok'; });
        if (mark != null) c[mark] = 'cur';
        return c;
      };
      const f = {
        note,
        arrays: [
          heights,
          { label: 'left[i]: nearest shorter bar to the left', values: [...left], cls: fill(left, o.markLeft) },
          { label: 'right[i]: nearest shorter bar to the right', values: [...right], cls: fill(right, o.markRight) },
          { label: 'area = h[i] × width, for each bar i', values: [...area], cls: o.areaCls || fill(area, o.markArea) }
        ],
        vars: Object.assign({}, o.i != null ? { i: o.i } : {}, o.width != null ? { width: o.width } : {}, o.area != null ? { area: o.area } : {}, { best })
      };
      if (o.showStack !== false) f.stack = { label: 'stack (index: height)', values: stack.map(k => `${k}: ${h[k]}`) };
      return f;
    }

    frames.push(snap('Each bar will ask: "How far can I spread before I meet a shorter bar?" First we walk from the <b>left</b> to find, for every bar, the nearest shorter bar on its left. Teal bars are on the stack.', { walk: 'from left' }));

    // one walk; dir = +1 (from the left) or -1 (from the right)
    function walk(dir) {
      const out = dir === 1 ? left : right;
      const side = dir === 1 ? 'left' : 'right';
      const none = dir === 1 ? -1 : n;
      const name = dir === 1 ? 'from left' : 'from right';
      const tag = dir === 1 ? '<b>Left walk.</b>' : '<b>Right walk.</b>';
      for (let s = 0; s < n; s++) {
        const i = dir === 1 ? s : n - 1 - s;
        while (stack.length && h[stack[stack.length - 1]] >= h[i]) {
          const k = stack.pop();
          frames.push(snap(`${tag} Bar ${i} has height ${h[i]}. The top of the stack was bar ${k}, height ${h[k]} (outlined). ${h[k]} &ge; ${h[i]}, so bar ${k} is not shorter. It can never stop bar ${i}, or any bar still to come, because bar ${i} is closer and at least as short. So we <b>pop</b> it.`, { i, walk: name, cls: { [k]: 'cmp' } }));
        }
        const mark = { [dir === 1 ? 'markLeft' : 'markRight']: i };
        if (stack.length) {
          const k = stack[stack.length - 1];
          out[i] = k;
          stack.push(i);
          frames.push(snap(`${tag} Bar ${i} has height ${h[i]}. The top of the stack is bar ${k}, height ${h[k]} (outlined), which is shorter. So the nearest shorter bar on the ${side} is bar ${k}: ${side}[${i}] = ${k}. Then push ${i}.`, Object.assign({ i, walk: name, cls: { [k]: 'cmp' } }, mark)));
        } else {
          out[i] = none;
          stack.push(i);
          frames.push(snap(`${tag} Bar ${i} has height ${h[i]}. The stack is empty, so no bar on the ${side} is shorter. Use the imaginary wall: ${side}[${i}] = ${none}. Then push ${i}.`, Object.assign({ i, walk: name }, mark)));
        }
      }
    }

    walk(1);
    stack = [];
    frames.push(snap(`The left walk is done. Now the same walk from the <b>right</b> end finds the nearest shorter bar on the right. If there is none, we use ${n}, a wall just after the last bar. The stack starts empty again.`, { walk: 'from right' }));
    walk(-1);
    stack = [];

    for (let i = 0; i < n; i++) {
      const width = right[i] - left[i] - 1;
      area[i] = h[i] * width;
      const cls = {};
      for (let k = left[i] + 1; k < right[i]; k++) cls[k] = 'win';
      if (left[i] >= 0) cls[left[i]] = 'bad';
      if (right[i] < n) cls[right[i]] = 'bad';
      const better = area[i] > best;
      if (better) best = area[i];
      const spread = width === 1
        ? `Bar ${i} (height ${h[i]}) cannot spread at all: on both sides it meets a shorter bar (red) or the end of the row straight away.`
        : `Bar ${i} (height ${h[i]}) spreads over the teal bars, from bar ${left[i] + 1} to bar ${right[i] - 1}, and stops at the shorter red bars or the end of the row.`;
      frames.push(snap(`${spread} Width = ${right[i]} - ${left[i] < 0 ? '(' + left[i] + ')' : left[i]} - 1 = ${width}. Area = ${h[i]} &times; ${width} = ${area[i]}.${better ? ' That is the best so far.' : ` Best stays ${best}.`}`, { i, walk: 'areas', width, area: area[i], cls, markArea: i, showStack: false }));
    }

    const ansCls = {};
    area.forEach((v, k) => { ansCls[k] = v === best ? 'ans' : 'dim'; });
    const last = snap(`Every bar has been the shortest bar once. The largest area is <b>${best}</b>.`, { walk: 'done', areaCls: ansCls, showStack: false });
    last.done = true;
    last.result = String(best);
    frames.push(last);
    return frames;
  }
});
