TRACE.register('css', {
  inputs: [
    { id: 'width', label: 'width (px)', value: '200' },
    { id: 'padding', label: 'padding (px, each side)', value: '20' },
    { id: 'border', label: 'border (px, each side)', value: '5' },
    { id: 'margin', label: 'margin (px, each side)', value: '10' },
    { id: 'sizing', label: 'box-sizing: content-box or border-box', value: 'content-box' }
  ],
  run(inp, T) {
    const px = (v, name) => {
      const n = T.int(String(v == null ? '' : v).trim().replace(/px$/i, ''), name);
      T.check(n >= 0 && n <= 2000, `${name} should be from 0 to 2000 px.`);
      return n;
    };
    const w = px(inp.width, 'width');
    const p = px(inp.padding, 'padding');
    const b = px(inp.border, 'border');
    const m = px(inp.margin, 'margin');
    const sizing = T.str(inp.sizing).toLowerCase();
    T.check(sizing === 'content-box' || sizing === 'border-box', 'For box-sizing, type content-box or border-box.');

    const calc = s => {
      const content = s === 'content-box' ? w : Math.max(0, w - 2 * p - 2 * b);
      const box = content + 2 * p + 2 * b;
      return { content, box, total: box + 2 * m };
    };
    const r = calc(sizing);
    const other = sizing === 'content-box' ? 'border-box' : 'content-box';
    const r2 = calc(other);

    const labels = ['margin', 'border', 'padding', 'content', 'padding', 'border', 'margin'];
    const slice = (cls, content) => ({
      title: 'one line across the box, left to right (px)',
      colLabels: labels,
      cells: [[m, b, p, content, p, b, m]],
      cls: Object.fromEntries(Object.entries(cls).map(([i, c]) => ['0,' + i, c]))
    });
    const rule = `.card { width: ${w}px; padding: ${p}px; border: ${b}px solid; margin: ${m}px; box-sizing: ${sizing}; }`;
    const frames = [];

    frames.push({
      note: `Every element is a box with four layers: the <b>content</b>, then <b>padding</b> (space inside the border), the <b>border</b>, and <b>margin</b> (space outside, between this box and its neighbours). Our rule is <code>${rule}</code>`,
      table: slice({}, sizing === 'content-box' ? w : '?')
    });

    if (sizing === 'content-box') {
      frames.push({
        note: `With <b>content-box</b> (the browser's default), <code>width</code> sets the <b>content only</b>. So the content is <b>${w}px</b> wide, and everything else is added around it.`,
        table: slice({ 3: 'cur' }, r.content),
        vars: { content: `${r.content}px` }
      });
    } else {
      const raw = w - 2 * p - 2 * b;
      frames.push({
        note: `With <b>border-box</b>, <code>width</code> is the size up to and including the border. The content gets what is left: ${w} − 2×${p} − 2×${b} = <b>${raw}px</b>.` +
          (raw < 0 ? ` That is below zero, so the browser makes the content 0px and the box grows larger than ${w}px.` : ''),
        table: slice({ 3: 'cur' }, r.content),
        vars: { width: `${w}px`, content: `${r.content}px` }
      });
    }

    const withPad = r.content + 2 * p;
    frames.push({
      note: `Add the padding on both sides: ${r.content} + 2 × ${p} = <b>${withPad}px</b>. Padding takes the element's background colour, so it looks like part of the box.`,
      table: slice({ 2: 'cur', 3: 'ok', 4: 'cur' }, r.content),
      vars: { content: `${r.content}px`, 'with padding': `${withPad}px` }
    });

    frames.push({
      note: `Add the border on both sides: ${withPad} + 2 × ${b} = <b>${r.box}px</b>. This is the <b>border box</b>: the width you actually see on screen, and the size DevTools shows when you hover over the element.`,
      table: slice({ 1: 'cur', 2: 'ok', 3: 'ok', 4: 'ok', 5: 'cur' }, r.content),
      vars: { content: `${r.content}px`, 'with padding': `${withPad}px`, 'visible box': `${r.box}px` }
    });

    frames.push({
      note: `Add the margin on both sides: ${r.box} + 2 × ${m} = <b>${r.total}px</b>. Margin is invisible, but it is the space this box takes up in the row. Two boxes like this side by side need ${2 * r.total}px.`,
      table: slice({ 0: 'cur', 1: 'ok', 2: 'ok', 3: 'ok', 4: 'ok', 5: 'ok', 6: 'cur' }, r.content),
      vars: { 'visible box': `${r.box}px`, 'space taken': `${r.total}px` }
    });

    frames.push({
      note: `The same numbers with <b>${other}</b> instead: content ${r2.content}px, visible box ${r2.box}px. ` +
        (sizing === 'content-box'
          ? `With border-box, <code>width: ${w}px</code> really means ${w}px on screen, which is easier to plan with. Many projects set <code>box-sizing: border-box</code> on every element for this reason.`
          : `With content-box, padding and border are added on top of the width, so the box would be ${r2.box}px wide.`),
      table: {
        title: 'both kinds of box-sizing (px)',
        colLabels: ['content', 'visible box', 'space taken'],
        rowLabels: [sizing, other],
        cells: [[r.content, r.box, r.total], [r2.content, r2.box, r2.total]],
        cls: { '0,1': 'win', '0,2': 'win' }
      },
      vars: { 'visible box': `${r.box}px`, 'space taken': `${r.total}px` },
      done: true, result: `${r.box}px visible, ${r.total}px with margins`, resultLabel: 'Width'
    });
    return frames;
  }
});
