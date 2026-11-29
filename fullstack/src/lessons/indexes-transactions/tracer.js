TRACE.register('btree-search', {
  inputs: [
    { id: 'keys', label: 'Keys in the index (numbers)', value: '3 7 12 15 19 22 26 31 35 38 41 44 48 52 57 60 63 67 71 75 78 82 86 90 93 97 99' },
    { id: 'target', label: 'Key to find', value: '63' },
    { id: 'fanout', label: 'Fanout: keys per page (2 to 10)', value: '3' }
  ],
  run(inp, T) {
    const raw = T.ints(inp.keys, 'The keys');
    const target = T.int(inp.target, 'The key to find');
    const fanout = T.int(inp.fanout, 'The fanout');
    T.check(fanout >= 2 && fanout <= 10, 'Use a fanout from 2 to 10 so each page fits on the screen.');
    const keys = Array.from(new Set(raw)).sort((a, b) => a - b);
    T.check(keys.length >= 2, 'Type at least 2 different keys.');
    T.check(keys.length <= 60, 'Use 60 keys or fewer so the steps stay readable.');
    const n = keys.length;
    const frames = [];
    const pos = keys.indexOf(target);
    const scanChecks = pos >= 0 ? pos + 1 : n;
    const changed = raw.length !== n || raw.some((v, i) => v !== keys[i]);

    frames.push({
      note: `An index keeps its keys <b>sorted</b>${changed ? ' (so the player sorted your list and removed repeats)' : ''}. We look for <b>${target}</b> among ${n} keys. A full scan reads from the left until it finds it: that takes <b>${scanChecks}</b> check${scanChecks === 1 ? '' : 's'}${pos >= 0 ? '' : ', and the key is not there'}.`,
      arrays: [{ label: `${n} sorted keys`, values: keys, cls: pos >= 0 ? { [pos]: 'ans' } : {} }],
      vars: { target, 'full scan checks': scanChecks }
    });

    // Part 1: binary search on the sorted array
    let lo = 0, hi = n - 1, steps = 0, found = -1;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      steps++;
      const cls = {};
      keys.forEach((_, i) => { if (i < lo || i > hi) cls[i] = 'dim'; });
      cls[mid] = keys[mid] === target ? 'ans' : 'cur';
      const ptrs = {};
      const addPtr = (i, s) => { ptrs[i] = ptrs[i] ? ptrs[i] + ' ' + s : s; };
      addPtr(lo, 'lo'); addPtr(mid, 'mid'); addPtr(hi, 'hi');
      let note;
      if (keys[mid] === target) {
        note = `Binary search, step ${steps}: the middle key is ${keys[mid]}. <b>Found it.</b>`;
        found = mid;
      } else if (keys[mid] < target) {
        note = `Binary search, step ${steps}: the middle of the live range is ${keys[mid]}, which is smaller than ${target}. Everything on its left is smaller too, so throw away that half.`;
      } else {
        note = `Binary search, step ${steps}: the middle of the live range is ${keys[mid]}, which is bigger than ${target}. Everything on its right is bigger too, so throw away that half.`;
      }
      frames.push({
        note,
        arrays: [{ label: 'binary search: grey keys are ruled out', values: keys, cls, ptrs }],
        vars: { lo, hi, mid, 'steps so far': steps }
      });
      if (found >= 0) break;
      if (keys[mid] < target) lo = mid + 1; else hi = mid - 1;
    }
    if (found < 0) {
      frames.push({
        note: `The live range is empty (lo passed hi), so <b>${target} is not in the list</b>. That took ${steps} steps.`,
        arrays: [{ label: 'binary search', values: keys, cls: Object.fromEntries(keys.map((_, i) => [i, 'dim'])) }],
        vars: { 'steps': steps }
      });
    }

    // Part 2: the same keys as a B-tree. Leaves hold up to `fanout` keys;
    // each page above holds, for each child, the smallest key under that child.
    const chunk = (arr, size) => { const out = []; for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size)); return out; };
    let level = chunk(keys, fanout).map(k => ({ keys: k, min: k[0], children: null }));
    const levels = [level];
    while (level.length > 1) {
      level = chunk(level, fanout).map(kids => ({ keys: kids.map(c => c.min), min: kids[0].min, children: kids }));
      levels.unshift(level);
    }
    const depth = levels.length;
    frames.push({
      note: `Now store the same ${n} keys as a <b>B-tree</b> with fanout ${fanout}. Each <b>leaf page</b> holds up to ${fanout} keys, and each page above holds up to ${fanout} signposts: the smallest key in each page below it. That gives ${depth} level${depth === 1 ? '' : 's'}.`,
      bars: { label: 'pages on each level', items: levels.map((lv, i) => ({ k: i === 0 ? 'level 1 (root)' : (i === depth - 1 ? `level ${i + 1} (leaves)` : `level ${i + 1}`), v: lv.length, show: `${lv.length} page${lv.length === 1 ? '' : 's'}` })) },
      vars: { keys: n, fanout, levels: depth }
    });

    let node = levels[0][0];
    let reads = 0;
    let upper = Infinity;
    for (let d = 0; d < depth; d++) {
      reads++;
      const isLeaf = node.children === null;
      const name = d === 0 ? 'root page' : (isLeaf ? 'leaf page' : `page on level ${d + 1}`);
      if (!isLeaf) {
        let pick = 0;
        for (let i = 0; i < node.keys.length; i++) if (node.keys[i] <= target) pick = i;
        const next = node.children[pick];
        upper = pick + 1 < node.keys.length ? node.keys[pick + 1] : upper;
        const range = upper === Infinity ? `${node.keys[pick]} and above` : `${node.keys[pick]} up to just below ${upper}`;
        frames.push({
          note: target < node.keys[0]
            ? `Read the <b>${name}</b> (page read ${reads}). ${target} is smaller than every signpost, so if it exists it is in the first child. Follow it.`
            : `Read the <b>${name}</b> (page read ${reads}). The last signpost not bigger than ${target} is <b>${node.keys[pick]}</b>, so ${target} can only be in that child (keys ${range}). Follow it.`,
          arrays: [{ label: `${name}: smallest key in each child`, values: node.keys, cls: { [pick]: 'cur' } }],
          vars: { 'page reads': reads, 'next page holds keys from': next.min }
        });
        node = next;
      } else {
        const at = node.keys.indexOf(target);
        frames.push({
          note: at >= 0
            ? `Read the <b>${name}</b> (page read ${reads}). It holds ${node.keys.join(', ')}, and there is <b>${target}</b>. In a real index the leaf also stores a pointer to the table row, so one more read fetches the row itself.`
            : `Read the <b>${name}</b> (page read ${reads}). It holds ${node.keys.join(', ')}. ${target} is not here, so it is not in the index at all.`,
          arrays: [{ label: name, values: node.keys, cls: at >= 0 ? { [at]: 'ans' } : Object.fromEntries(node.keys.map((_, i) => [i, 'dim'])) }],
          vars: { 'page reads': reads }
        });
      }
    }

    const real = Math.ceil(Math.log(1000000) / Math.log(200) - 1e-9);
    frames.push({
      note: `Summary for ${n} keys. Full scan: ${scanChecks} checks. Binary search: ${steps} steps. B-tree: ${reads} page reads. The B-tree's real strength is the fanout: a real page of a few kilobytes holds a few hundred keys, so with a fanout of 200, ${real} levels already cover 10 lakh rows (200 × 200 × 200 = 80 lakh).`,
      bars: { label: 'work to find the key', items: [
        { k: 'full scan (checks)', v: scanChecks, cls: 'bad' },
        { k: 'binary search (steps)', v: steps, cls: 'cmp' },
        { k: 'B-tree (page reads)', v: reads, cls: 'ok' }
      ] },
      vars: { 'full scan': scanChecks, 'binary search': steps, 'B-tree reads': reads },
      done: true, result: found >= 0 ? `found ${target} in ${reads} page reads` : `${target} not found (${reads} page reads)`, resultLabel: 'B-tree lookup'
    });
    return frames;
  }
});
