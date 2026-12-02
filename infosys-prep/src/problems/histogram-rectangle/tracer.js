TRACE.register('histogram-rectangle', {
  inputs: [
    { id: 'heights', label: 'heights (how tall each bar is)', value: '2 4 3 5 1 3' }
  ],
  run(inp, T) {
    const heights = T.ints(inp.heights, 'heights');
    T.check(heights.length <= 10, 'Use 10 bars or fewer so the steps stay readable.');
    T.check(heights.every(height => height >= 0), 'Heights cannot be negative.');
    T.check(heights.every(height => height <= 1000000), 'Keep each height at most 1,000,000 so the numbers stay readable.');

    const n = heights.length;
    const left = Array(n).fill('?');
    const right = Array(n).fill('?');
    const area = Array(n).fill('?');
    const frames = [];
    let stack = [];
    let best = 0;

    // build one frame: heights row (with colours), the three answer rows, and the stack
    function snap(note, opts) {
      const options = opts || {};
      const cls = {};
      stack.forEach(position => { cls[position] = 'win'; });
      Object.assign(cls, options.cls || {});
      if (options.i != null) cls[options.i] = 'cur';
      const heightRow = { label: 'heights', values: [...heights], cls };
      if (options.i != null) heightRow.ptrs = { [options.i]: 'i' };
      const fill = (row, mark) => {
        const marks = {};
        row.forEach((value, position) => { if (value !== '?') marks[position] = 'ok'; });
        if (mark != null) marks[mark] = 'cur';
        return marks;
      };
      const frame = {
        note,
        arrays: [
          heightRow,
          { label: 'left[i]: nearest shorter bar to the left', values: [...left], cls: fill(left, options.markLeft) },
          { label: 'right[i]: nearest shorter bar to the right', values: [...right], cls: fill(right, options.markRight) },
          { label: 'area = heights[i] × width, for each bar i', values: [...area], cls: options.areaCls || fill(area, options.markArea) }
        ],
        vars: Object.assign({}, options.i != null ? { i: options.i } : {}, options.width != null ? { width: options.width } : {}, options.area != null ? { area: options.area } : {}, { best })
      };
      if (options.showStack !== false) frame.stack = { label: 'stack (position: height)', values: stack.map(position => `${position}: ${heights[position]}`) };
      return frame;
    }

    frames.push(snap(`There are ${n} bars with heights ${heights.join(', ')}. We want the largest rectangle that fits under them. Each bar will be the shortest bar of one rectangle and ask: "How far can I spread before I meet a shorter bar?" First we walk from the <b>left</b> to find, for every bar, the nearest shorter bar on its left (left[i]). Teal bars are on the stack: a pile of bar positions where we only add or remove at the top.`, { walk: 'from left' }));

    // one walk; dir = +1 (from the left) or -1 (from the right)
    function walk(dir) {
      const out = dir === 1 ? left : right;
      const side = dir === 1 ? 'left' : 'right';
      const none = dir === 1 ? -1 : n;
      const name = dir === 1 ? 'from left' : 'from right';
      const tag = dir === 1 ? '<b>Left walk.</b>' : '<b>Right walk.</b>';
      for (let s = 0; s < n; s++) {
        const i = dir === 1 ? s : n - 1 - s;
        while (stack.length && heights[stack[stack.length - 1]] >= heights[i]) {
          const top = stack.pop();
          frames.push(snap(`${tag} The bar at position ${i} has height ${heights[i]}. The top of the stack is the bar at position ${top}, height ${heights[top]} (outlined). ${heights[top]} &ge; ${heights[i]}, so it is not shorter and cannot stop this bar. It cannot stop any bar still to come either, because position ${i} is closer and at least as short. So we <b>pop</b> it (take it off the top).`, { i, walk: name, cls: { [top]: 'cmp' } }));
        }
        const mark = { [dir === 1 ? 'markLeft' : 'markRight']: i };
        if (stack.length) {
          const top = stack[stack.length - 1];
          out[i] = top;
          stack.push(i);
          frames.push(snap(`${tag} The bar at position ${i} has height ${heights[i]}. The top of the stack is the bar at position ${top}, height ${heights[top]} (outlined), which is shorter. So the nearest shorter bar on the ${side} is at position ${top}: ${side}[${i}] = ${top}. Then we push ${i} (put it on top), so later bars can find it.`, Object.assign({ i, walk: name, cls: { [top]: 'cmp' } }, mark)));
        } else {
          out[i] = none;
          stack.push(i);
          frames.push(snap(`${tag} The bar at position ${i} has height ${heights[i]}. The stack is empty, so no bar on the ${side} is shorter. We use the pretend wall: ${side}[${i}] = ${none}. Then we push ${i}.`, Object.assign({ i, walk: name }, mark)));
        }
      }
    }

    walk(1);
    stack = [];
    frames.push(snap(`The left walk is done. Now the same walk from the <b>right</b> end finds the nearest shorter bar on the right (right[i]). If there is none, we use ${n}, a pretend wall just after the last bar. The stack starts empty again.`, { walk: 'from right' }));
    walk(-1);
    stack = [];

    for (let i = 0; i < n; i++) {
      const width = right[i] - left[i] - 1;
      area[i] = heights[i] * width;
      const cls = {};
      for (let j = left[i] + 1; j < right[i]; j++) cls[j] = 'win';
      if (left[i] >= 0) cls[left[i]] = 'bad';
      if (right[i] < n) cls[right[i]] = 'bad';
      const better = area[i] > best;
      if (better) best = area[i];
      const spread = width === 1
        ? `The bar at position ${i} (height ${heights[i]}) cannot spread at all: on both sides it meets a shorter bar (red) or the end of the row straight away.`
        : `The bar at position ${i} (height ${heights[i]}) is the shortest bar of this rectangle. It spreads over the teal bars, from position ${left[i] + 1} to position ${right[i] - 1}, and stops at the shorter red bars or the end of the row.`;
      frames.push(snap(`${spread} Width = ${right[i]} - ${left[i] < 0 ? '(' + left[i] + ')' : left[i]} - 1 = ${width}. Area = ${heights[i]} &times; ${width} = ${area[i]}.${better ? ' That is the best so far.' : ` Best stays ${best}.`}`, { i, walk: 'areas', width, area: area[i], cls, markArea: i, showStack: false }));
    }

    const ansCls = {};
    area.forEach((value, position) => { ansCls[position] = value === best ? 'ans' : 'dim'; });
    const last = snap(`Every bar has been the shortest bar once. The largest area is <b>${best}</b>.`, { walk: 'done', areaCls: ansCls, showStack: false });
    last.done = true;
    last.result = String(best);
    frames.push(last);
    return frames;
  }
});
