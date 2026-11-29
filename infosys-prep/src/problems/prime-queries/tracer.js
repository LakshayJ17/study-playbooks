TRACE.register('prime-queries', {
  inputs: [
    { id: 'q', label: 'queries (one "l r" pair per line)', value: '1 10\n6 20\n14 16\n13 13', type: 'textarea', rows: 5 }
  ],
  run(inp, T) {
    const lines = T.lines(inp.q);
    T.check(lines.length >= 1, 'Type at least one query, like 1 10.');
    T.check(lines.length <= 6, 'Use 6 queries or fewer so the steps stay readable.');
    const queries = lines.map((line, i) => {
      const v = T.ints(line, `Query ${i + 1}`);
      T.check(v.length === 2, `Query ${i + 1} needs exactly two numbers: l and r.`);
      T.check(v[0] >= 1 && v[0] <= v[1], `In query ${i + 1}, l must be at least 1 and not bigger than r.`);
      T.check(v[1] <= 50, 'Keep every r at 50 or less so the number grid stays readable.');
      return v;
    });

    const n = Math.max(...queries.map(v => v[1]));
    const isPrime = T.range(n + 1).map(x => x >= 2);
    const rows = Math.floor(n / 10) + 1;
    const key = x => Math.floor(x / 10) + ',' + (x % 10);
    const frames = [];

    // the sieve picture: numbers 0..n in rows of 10
    function sieveTable(cls) {
      const cells = T.range(rows).map(r => T.range(10).filter(c => r * 10 + c <= n).map(c => r * 10 + c));
      return { title: 'numbers 0 to ' + n, cells, cls };
    }
    function baseCls(doneUpTo) {
      const cls = {};
      for (let x = 0; x <= n; x++) {
        if (!isPrime[x]) cls[key(x)] = 'dim';
        else if (x <= doneUpTo) cls[key(x)] = 'ok';
      }
      return cls;
    }

    frames.push({
      note: `The biggest r is ${n}, so n = ${n}: we only need primes up to ${n}. Write the numbers 0 to ${n}. 0 and 1 are not prime, so they start crossed out (grey). Every other number is "maybe prime" for now.`,
      table: sieveTable(baseCls(-1)),
      vars: { n }
    });

    let i = 2;
    while (i * i <= n) {
      if (!isPrime[i]) {
        const cls = baseCls(i - 1);
        cls[key(i)] = 'cur';
        frames.push({
          note: `i = ${i} is already crossed out (it is a multiple of a smaller prime), so we skip it. Its multiples were crossed out already too.`,
          table: sieveTable(cls),
          vars: { i, 'i * i': i * i, n }
        });
      } else {
        const crossed = [];
        for (let j = i * i; j <= n; j += i) { isPrime[j] = false; crossed.push(j); }
        const cls = baseCls(i - 1);
        crossed.forEach(j => { cls[key(j)] = 'bad'; });
        cls[key(i)] = 'cur';
        frames.push({
          note: `i = ${i} is not crossed out, so ${i} is prime. Cross out its multiples, starting at ${i} × ${i} = ${i * i}: <b>${crossed.join(', ')}</b> (red). ` +
            (i === 2 ? '2 itself stays, because it is prime.' : `Smaller multiples like ${2 * i} were already crossed out by a smaller prime.`),
          table: sieveTable(cls),
          vars: { i, 'i * i': i * i, n }
        });
      }
      i++;
    }
    const primes = T.range(n + 1).filter(x => isPrime[x]);
    frames.push({
      note: `Next is i = ${i}, but ${i} × ${i} = ${i * i} is more than ${n}, so we stop. A crossed-out number always has a factor no bigger than its square root, so everything still standing is prime: <b>${primes.length ? primes.join(', ') : 'none'}</b> (green).`,
      table: sieveTable(baseCls(n)),
      vars: { i, 'i * i': i * i, n }
    });

    // the count picture: two rows per group of ten (the number, then count[x] under it)
    const count = Array(n + 1).fill(null);
    function countTable(extra) {
      const cells = [], rowLabels = [], cls = {};
      for (let r = 0; r < rows; r++) {
        const xs = T.range(10).map(c => r * 10 + c).filter(x => x <= n);
        cells.push(xs);
        cells.push(xs.map(x => (count[x] !== null ? count[x] : '')));
        rowLabels.push('x', 'count');
        T.range(10).forEach(c => { if (r * 10 + c <= n && isPrime[r * 10 + c]) cls[(2 * r) + ',' + c] = 'ok'; });
      }
      (extra || []).forEach(([x, row, c]) => { cls[(2 * Math.floor(x / 10) + row) + ',' + (x % 10)] = c; });
      return { title: 'count[x] = primes from 1 to x', rowLabels, cells, cls };
    }

    count[0] = 0;
    frames.push({
      note: 'Now we build <code>count[x]</code> = how many primes there are from 1 to x. <code>count[0] = 0</code>, because there are no numbers yet. The rule: <code>count[x] = count[x − 1] + 1</code> if x is prime, otherwise <code>count[x] = count[x − 1]</code>.',
      table: countTable([[0, 1, 'cur']]),
      vars: { x: 0, 'count[x]': 0 }
    });
    const oneByOne = n <= 12 ? n : 10;
    for (let x = 1; x <= oneByOne; x++) {
      count[x] = count[x - 1] + (isPrime[x] ? 1 : 0);
      frames.push({
        note: isPrime[x]
          ? `x = ${x} is prime, so the count goes up: count[${x}] = count[${x - 1}] + 1 = ${count[x - 1]} + 1 = <b>${count[x]}</b>.`
          : `x = ${x} is not prime, so the count stays: count[${x}] = count[${x - 1}] = <b>${count[x]}</b>.`,
        table: countTable([[x, 1, 'cur'], [x - 1, 1, 'cmp']]),
        vars: { x, 'count[x]': count[x] }
      });
    }
    for (let start = oneByOne + 1; start <= n; start = Math.floor(start / 10) * 10 + 10) {
      const end = Math.min(n, Math.floor(start / 10) * 10 + 9);
      for (let x = start; x <= end; x++) count[x] = count[x - 1] + (isPrime[x] ? 1 : 0);
      const ps = primes.filter(p => p >= start && p <= end);
      const extra = T.range(end - start + 1).map(d => [start + d, 1, 'cur']);
      frames.push({
        note: `The same rule for ${start === end ? start : start + ' to ' + end}: the count goes up by 1 only at ${ps.length ? 'the green numbers (' + ps.join(', ') + ')' : 'green numbers, and there are none here'}. So count[${end}] = <b>${count[end]}</b>.`,
        table: countTable(extra),
        vars: { x: end, 'count[x]': count[end] }
      });
    }

    const answers = [];
    queries.forEach(([l, r]) => {
      const ans = count[r] - count[l - 1];
      answers.push(ans);
      const extra = [];
      for (let x = l; x <= r; x++) extra.push([x, 0, isPrime[x] ? 'ans' : 'win']);
      extra.push([l - 1, 1, 'cmp'], [r, 1, 'cur']);
      const inside = primes.filter(p => p >= l && p <= r);
      frames.push({
        note: `Query l = ${l}, r = ${r}. Primes from 1 to ${r}: count[${r}] = ${count[r]}. ` +
          (l === 1 ? 'Nothing comes before l = 1, so we subtract count[0] = 0. ' : `Primes from 1 to ${l - 1} (just before l): count[${l - 1}] = ${count[l - 1]}. `) +
          `So count[r] − count[l − 1] = ${count[r]} − ${count[l - 1]} = <b>${ans}</b> ${ans === 1 ? 'prime lies' : 'primes lie'} in [${l}, ${r}]${inside.length ? ': ' + inside.join(', ') : ''}. One subtraction, no loop.`,
        table: countTable(extra),
        vars: { l, r, 'count[r]': count[r], 'count[l - 1]': count[l - 1], 'count[r] - count[l - 1]': ans }
      });
    });

    frames.push({
      note: `Every query took one subtraction. The program prints the answers one per line: ${answers.join(', ')}.`,
      table: countTable(),
      vars: { q: queries.length },
      done: true,
      result: answers.join(', ')
    });
    return frames;
  }
});
