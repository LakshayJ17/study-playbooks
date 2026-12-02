TRACE.register('string-permutations', {
  inputs: [
    { id: 'word', label: 'word (the letters)', value: 'aab' }
  ],
  run(inp, T) {
    const word = T.str(inp.word).replace(/\s+/g, '');
    T.check(word.length > 0, 'Type a few letters, for example aab.');
    T.check(/^[a-z]+$/.test(word), 'Use only lowercase letters a to z.');
    T.check(word.length <= 4, 'Use 4 letters or fewer. The words grow very fast (4 letters can already make 24), so the steps would get too long.');

    const letters = word.split('').sort();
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
        arrays.push({ label: 'words (finished)', values: [...found], cls: c, idx: false });
      }
      return {
        note,
        arrays,
        stack: { label: 'path (letters placed so far)', values: [...path] },
        vars: Object.assign(look != null ? { i: look } : {}, { 'len(path)': path.length, 'len(words)': found.length })
      };
    };

    frames.push(snap(`The word is ${word}. We want every different word that uses all of its letters, each once, in dictionary order. First sort the letters: letters = <b>${letters.join(' ')}</b>, so n = ${n}. Each letter is a tile; tile i is letters[i]. We fill the new word one letter at a time. For each letter, i walks the tiles from left to right. A green tile has used[i] = true (it is already in path), so we pass over it.`, null));

    function build() {
      if (path.length === n) {
        found.push(path.join(''));
        frames.push(snap(`Base case: len(path) = ${n} = n, so every letter is placed. <b>${path.join('')}</b> is a finished word. Add it to words, then go back to the call that is waiting.`, null, null, { newWord: true }));
        return;
      }
      const place = path.length + 1;
      for (let i = 0; i < n; i++) {
        if (used[i]) continue;
        if (i > 0 && letters[i] === letters[i - 1] && !used[i - 1]) {
          frames.push(snap(`Letter ${place} of the new word, i = ${i}: letters[${i}] = "${letters[i]}" is the same letter as letters[${i - 1}], and used[${i - 1}] is false (tile ${i - 1} is still free). <b>Skip</b> it. Using it here would only repeat the words we got from tile ${i - 1}.`, i, 'bad'));
          continue;
        }
        used[i] = true;
        path.push(letters[i]);
        frames.push(snap(`Letter ${place} of the new word, i = ${i}: used[${i}] is false, so tile ${i} ("${letters[i]}") is free. <b>Choose</b> it: used[${i}] = true, and "${letters[i]}" goes on the end of path. Now explore: ${place === n ? 'call build() again. Every letter is placed, so that call is the base case.' : 'call build() for letter ' + (place + 1) + '.'}`, i, 'cur'));
        build();
        path.pop();
        used[i] = false;
        const more = used.some((u, j) => j > i && !u);   // any free tile left to try for this place?
        frames.push(snap(`Back at letter ${place}. <b>Un-choose</b>: take "${letters[i]}" off the end of path and set used[${i}] = false, so tile ${i} is free again. ${more ? `Then try the next free tile for letter ${place}.` : `No tiles are left to try for letter ${place}, so this call is finished${place > 1 ? ' and we go back up' : ''}.`}`, i, 'cmp'));
      }
    }
    build();

    const all = {};
    found.forEach((_, k) => { all[k] = 'ans'; });
    frames.push({
      note: `Every choice has been tried. words holds ${found.length} different word${found.length === 1 ? '' : 's'}, already in dictionary order because we always tried smaller letters first. The code prints them one per line.`,
      arrays: [{ label: 'words (finished)', values: [...found], cls: all, idx: false }],
      stack: { label: 'path (letters placed so far)', values: [] },
      vars: { 'len(words)': found.length },
      done: true,
      result: found.length <= 6 ? found.join(' ') : `${found.length} words`
    });
    return frames;
  }
});
