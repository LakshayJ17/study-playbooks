TRACE.register('string-permutations', {
  inputs: [
    { id: 's', label: 's (the letters)', value: 'aab' }
  ],
  run(inp, T) {
    const s = T.str(inp.s).replace(/\s+/g, '');
    T.check(s.length > 0, 'Type a few letters, for example aab.');
    T.check(/^[a-z]+$/.test(s), 'Use only lowercase letters a to z.');
    T.check(s.length <= 4, 'Use 4 letters or fewer. The words grow very fast (4 letters can already make 24), so the steps would get too long.');

    const letters = s.split('').sort();
    const n = letters.length;
    const used = Array(n).fill(false);
    const path = [];
    const found = [];
    const frames = [];

    // tiles row: green = on the path, amber = looked at now, red = skipped now
    const snap = (note, look, how, extra) => {
      const cls = {};
      used.forEach((u, k) => { if (u) cls[k] = 'ok'; });
      if (look != null) cls[look] = how;
      const arrays = [{ label: 'letters (sorted tiles)', values: [...letters], cls, ptrs: look != null ? { [look]: 'i' } : {} }];
      if (found.length) {
        const c = {};
        if (extra && extra.newWord) c[found.length - 1] = 'ok';
        arrays.push({ label: 'out (words found)', values: [...found], cls: c, idx: false });
      }
      return {
        note,
        arrays,
        stack: { label: 'path (letters placed so far)', values: [...path] },
        vars: Object.assign(look != null ? { i: look } : {}, { 'len(path)': path.length, 'len(out)': found.length })
      };
    };

    frames.push(snap(`First sort the letters: letters = <b>${letters.join(' ')}</b>, so n = ${n}. We fill ${n} place${n === 1 ? '' : 's'}, one at a time. For each place, i walks the tiles from left to right. A green tile has used[i] = true (it is already on the path), so we pass over it.`, null));

    function solve() {
      if (path.length === n) {
        found.push(path.join(''));
        frames.push(snap(`Base case: len(path) = ${n} = n, so all places are filled. <b>${path.join('')}</b> is a finished word. Add it to out, then go back to the call that is waiting.`, null, null, { newWord: true }));
        return;
      }
      const place = path.length + 1;
      for (let i = 0; i < n; i++) {
        if (used[i]) continue;
        if (i > 0 && letters[i] === letters[i - 1] && !used[i - 1]) {
          frames.push(snap(`Place ${place}, i = ${i}: letters[${i}] = "${letters[i]}" is the same letter as letters[${i - 1}], and used[${i - 1}] is false (tile ${i - 1} is still free). <b>Skip</b> it. Starting here would only repeat the words we got from tile ${i - 1}.`, i, 'bad'));
          continue;
        }
        used[i] = true;
        path.push(letters[i]);
        frames.push(snap(`Place ${place}, i = ${i}: used[${i}] is false, so tile ${i} ("${letters[i]}") is free. <b>Choose</b> it: used[${i}] = true, and "${letters[i]}" goes on the end of path. Now explore: ${place === n ? 'call solve() again. Every place is full, so that call is the base case.' : 'call solve() for place ' + (place + 1) + '.'}`, i, 'cur'));
        solve();
        path.pop();
        used[i] = false;
        const more = used.some((u, j) => j > i && !u);   // any free tile left to try for this place?
        frames.push(snap(`Back at place ${place}. <b>Un-choose</b>: take "${letters[i]}" off the end of path and set used[${i}] = false, so tile ${i} is free again. ${more ? `Then try the next free tile for place ${place}.` : `No tiles are left to try for place ${place}, so this call is finished${place > 1 ? ' and we go back up' : ''}.`}`, i, 'cmp'));
      }
    }
    solve();

    const all = {};
    found.forEach((_, k) => { all[k] = 'ans'; });
    frames.push({
      note: `Every choice has been tried. out holds ${found.length} different word${found.length === 1 ? '' : 's'}, already in dictionary order because we always tried smaller letters first. The code prints them one per line.`,
      arrays: [{ label: 'out (words found)', values: [...found], cls: all, idx: false }],
      stack: { label: 'path (letters placed so far)', values: [] },
      vars: { 'len(out)': found.length },
      done: true,
      result: found.length <= 6 ? found.join(' ') : `${found.length} words`
    });
    return frames;
  }
});
