TRACE.register('react', {
  inputs: [
    { id: 'old', label: 'Old tree (on screen now)', type: 'textarea', rows: 7,
      value: 'div\n  h1: Cart (2 items)\n  ul\n    li key=7: Milk\n    li key=9: Bread\n  p: Total ₹70' },
    { id: 'new', label: 'New tree (after the state change)', type: 'textarea', rows: 7,
      value: 'div\n  h1: Cart (3 items)\n  ul\n    li key=3: Eggs\n    li key=7: Milk\n    li key=9: Bread\n  p: Total ₹130' },
    { id: 'match', label: 'Match list items by: key or index', value: 'key' }
  ],
  run(inp, T) {
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const mode = T.str(inp.match).toLowerCase();
    T.check(mode === 'key' || mode === 'index', 'Type key or index in the last box.');

    function parse(text, name) {
      const raw = String(text == null ? '' : text).replace(/\t/g, '  ').split(/\r?\n/).filter(l => l.trim());
      T.check(raw.length > 0, `The ${name} is empty. Type one element per line, with children indented by two spaces.`);
      T.check(raw.length <= 14, `Keep the ${name} to 14 lines or fewer so the steps stay readable.`);
      const root = { children: [] };
      const stack = [{ node: root, indent: -1 }];
      for (const line of raw) {
        const indent = line.match(/^ */)[0].length;
        const content = line.trim();
        const m = content.match(/^([A-Za-z][\w-]*)(?:\s+key=([^\s:]+))?\s*(?::\s*(.*))?$/);
        T.check(m, `"${content}" in the ${name} should look like  li key=a: Milk  (a tag, an optional key, then a colon and the text).`);
        const node = { tag: m[1], key: m[2] || null, text: (m[3] || '').trim(), children: [] };
        while (stack[stack.length - 1].indent >= indent) stack.pop();
        stack[stack.length - 1].node.children.push(node);
        stack.push({ node, indent });
      }
      T.check(root.children.length === 1, `The ${name} needs exactly one top element (like div) with everything else indented under it.`);
      (function checkKeys(n) {
        const seen = new Set();
        n.children.forEach(c => {
          if (c.key) { T.check(!seen.has(c.key), `Two items in the ${name} share key=${c.key}. Keys must be unique among siblings.`); seen.add(c.key); }
          checkKeys(c);
        });
      })(root.children[0]);
      return root.children[0];
    }
    const oldTree = parse(inp.old, 'old tree');
    const newTree = parse(inp.new, 'new tree');
    const count = n => 1 + n.children.reduce((s, c) => s + count(c), 0);
    const desc = (n, depth) => '· '.repeat(depth) + n.tag + (n.key && mode === 'key' ? ` key=${n.key}` : '') + (n.text ? `: ${n.text}` : '');

    // Walk both trees like React's reconciler and record one step per element.
    const steps = [];
    function diff(o, n, depth, how, moved) {
      if (o.tag !== n.tag) {
        steps.push({ o: desc(o, depth), n: desc(n, depth), work: 'replace', changed: true,
          note: `${how}The old element is a <b>${esc(o.tag)}</b> but the new one is a <b>${esc(n.tag)}</b>. A different type means React throws the old element away, with everything inside it, and builds the new one from scratch.` });
        return;
      }
      const textChanged = o.text !== n.text;
      const work = [moved ? 'move' : '', textChanged ? 'new text' : ''].filter(Boolean).join(' + ') || 'keep';
      let note = `${how}Same type (<b>${esc(n.tag)}</b>)`;
      if (textChanged) note += `, but the text changed from "${esc(o.text)}" to "${esc(n.text)}". React keeps the element and changes only its text.`;
      else if (n.text) note += ' and the same text. Nothing to do: the real element is left exactly as it is.';
      else note += `, nothing else to change. React keeps the real element${n.children.length ? ' and now compares its children' : ''}.`;
      if (moved) note += ' It also has to slide to a new place in the list, so React moves the existing element (it does not create a new one).';
      steps.push({ o: desc(o, depth), n: desc(n, depth), work, changed: work !== 'keep', note });
      diffChildren(o.children, n.children, depth + 1, n.tag);
    }
    function diffChildren(oc, nc, depth, parent) {
      const keyed = mode === 'key' && oc.length > 0 && nc.length > 0 && oc.concat(nc).every(c => c.key);
      if (keyed) {
        const oldIndex = new Map(oc.map((c, i) => [c.key, i]));
        const newKeys = new Set(nc.map(c => c.key));
        let lastPlaced = 0;
        nc.forEach(c => {
          if (!oldIndex.has(c.key)) {
            steps.push({ o: '—', n: desc(c, depth), work: 'create', changed: true,
              note: `Key <b>${esc(c.key)}</b> did not exist in the old list, so React creates one new <b>${esc(c.tag)}</b> and inserts it. The other items are matched by their keys, not by position.` });
            return;
          }
          const i = oldIndex.get(c.key);
          const moved = i < lastPlaced;
          if (!moved) lastPlaced = i;
          diff(oc[i], c, depth, `Key <b>${esc(c.key)}</b> was in the old list too, so React pairs the old and new item. `, moved);
        });
        oc.forEach(o => {
          if (!newKeys.has(o.key)) {
            steps.push({ o: desc(o, depth), n: '—', work: 'remove', changed: true,
              note: `Key <b>${esc(o.key)}</b> is not in the new list, so React removes that element from the page.` });
          }
        });
        return;
      }
      const listy = oc.concat(nc).some(c => c.key);
      const why = n => `child ${n} of <b>${esc(parent)}</b>, matched by position${listy && mode === 'index' ? ' (key = index)' : ''}`;
      for (let i = 0; i < Math.max(oc.length, nc.length); i++) {
        if (i >= oc.length) {
          steps.push({ o: '—', n: desc(nc[i], depth), work: 'create', changed: true,
            note: `Next, ${why(i)}: the old tree had nothing here, so React creates a new <b>${esc(nc[i].tag)}</b>.` });
        } else if (i >= nc.length) {
          steps.push({ o: desc(oc[i], depth), n: '—', work: 'remove', changed: true,
            note: `Next, ${why(i)}: the new tree has nothing here, so React removes the old <b>${esc(oc[i].tag)}</b>.` });
        } else {
          const extra = mode === 'index' && (oc[i].key || nc[i].key) && oc[i].text !== nc[i].text && oc[i].tag === nc[i].tag
            ? ` Anything stored inside it (a ticked box, typed text) stays at position ${i}, now next to the wrong item.` : '';
          const before = steps.length;
          diff(oc[i], nc[i], depth, `Next, ${why(i)}. `);
          steps[before].note += extra;
        }
      }
    }
    diff(oldTree, newTree, 0, 'Start at the top element. ');

    const frames = [];
    const oldCount = count(oldTree), newCount = count(newTree);
    frames.push({
      note: `React keeps the <b>old tree</b>: a plain JavaScript description of what is on screen (${oldCount} elements). After a state change, the component runs again and returns a <b>new tree</b> (${newCount} elements). These trees are the <b>virtual DOM</b>. Now React compares them from the top, matching list items by <b>${mode}</b>.`,
      vars: { 'old tree': `${oldCount} elements`, 'new tree': `${newCount} elements`, 'match lists by': mode }
    });
    const cells = [];
    const cls = {};
    let work = 0;
    steps.forEach((s, k) => {
      if (s.changed) work++;
      cells.push([s.o, s.n, s.work]);
      Object.keys(cls).forEach(key => { if (cls[key] === 'cur') delete cls[key]; });
      for (let j = 0; j < 3; j++) cls[`${k},${j}`] = 'cur';
      frames.push({
        note: s.note,
        table: { title: 'old tree vs new tree', colLabels: ['old', 'new', 'DOM work'], cells: T.clone(cells), cls: T.clone(cls) },
        vars: { 'elements compared': k + 1, 'DOM changes so far': work }
      });
      for (let j = 0; j < 2; j++) delete cls[`${k},${j}`];
      cls[`${k},2`] = s.changed ? 'win' : 'dim';
    });
    frames.push({
      note: `Done. <b>${work}</b> of the ${steps.length} compared elements needed real DOM work. React applies just those changes; everything marked <b>keep</b> stays untouched, including typed text, focus and scroll position. Rebuilding the page by hand with innerHTML would have re-created all ${newCount} elements.${mode === 'key' ? ' Now type <b>index</b> in the last box and run again to see what happens without keys.' : ''}`,
      table: { title: 'old tree vs new tree', colLabels: ['old', 'new', 'DOM work'], cells: T.clone(cells), cls: T.clone(cls) },
      vars: { 'elements compared': steps.length, 'DOM changes': work },
      done: true, result: `${work} DOM change${work === 1 ? '' : 's'}`, resultLabel: 'Real DOM work'
    });
    return frames;
  }
});
