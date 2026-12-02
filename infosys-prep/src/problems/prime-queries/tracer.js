TRACE.register('prime-queries', {
  inputs: [
    { id: 'queries', label: 'queries (one "low high" pair per line)', value: '1 10\n6 20\n14 16\n13 13', type: 'textarea', rows: 5 }
  ],
  run(inp, T) {
    const lines = T.lines(inp.queries);
    T.check(lines.length >= 1, 'Type at least one query, like 1 10.');
    T.check(lines.length <= 6, 'Use 6 queries or fewer so the steps stay readable.');
    const queries = lines.map((line, pos) => {
      const pair = T.ints(line, `Query ${pos + 1}`);
      T.check(pair.length === 2, `Query ${pos + 1} needs exactly two numbers: low and high.`);
      T.check(pair[0] >= 1 && pair[0] <= pair[1], `In query ${pos + 1}, low must be at least 1 and not bigger than high.`);
      T.check(pair[1] <= 50, 'Keep every high at 50 or less so the number grid stays readable.');
      return pair;
    });

    const limit = Math.max(...queries.map(pair => pair[1]));
    const isPrime = T.range(limit + 1).map(number => number >= 2);
    const rows = Math.floor(limit / 10) + 1;
    const key = number => Math.floor(number / 10) + ',' + (number % 10);
    const frames = [];

    // the sieve picture: numbers 0..limit in rows of 10
    function sieveTable(cls) {
      const cells = T.range(rows).map(row => T.range(10).filter(col => row * 10 + col <= limit).map(col => row * 10 + col));
      return { title: 'numbers 0 to ' + limit, cells, cls };
    }
    function baseCls(doneUpTo) {
      const cls = {};
      for (let number = 0; number <= limit; number++) {
        if (!isPrime[number]) cls[key(number)] = 'dim';
        else if (number <= doneUpTo) cls[key(number)] = 'ok';
      }
      return cls;
    }

    frames.push({
      note: `There ${queries.length === 1 ? 'is 1 query' : 'are ' + queries.length + ' queries'}. Each one asks how many primes lie from low to high. Instead of testing numbers again for every query, we find every prime once, then count them once. The biggest high is ${limit}, so limit = ${limit}: we only need the numbers 0 to ${limit}. 0 and 1 are not prime, so they start crossed out (grey). Every other number is "maybe prime" for now.`,
      table: sieveTable(baseCls(-1)),
      vars: { limit }
    });

    let i = 2;
    while (i * i <= limit) {
      if (!isPrime[i]) {
        const cls = baseCls(i - 1);
        cls[key(i)] = 'cur';
        frames.push({
          note: `i = ${i} is already crossed out: it is a multiple of a smaller prime, so it is not prime. We skip it, because its multiples are multiples of that smaller prime and are crossed out already.`,
          table: sieveTable(cls),
          vars: { i, 'i * i': i * i, limit }
        });
      } else {
        const crossed = [];
        for (let multiple = i * i; multiple <= limit; multiple += i) { isPrime[multiple] = false; crossed.push(multiple); }
        const cls = baseCls(i - 1);
        crossed.forEach(multiple => { cls[key(multiple)] = 'bad'; });
        cls[key(i)] = 'cur';
        frames.push({
          note: `i = ${i} is not crossed out, so no smaller prime divides it: ${i} is prime. A multiple of ${i} is not prime, so cross out its multiples, starting at ${i} × ${i} = ${i * i}: <b>${crossed.join(', ')}</b> (red). ` +
            (i === 2 ? '2 itself stays, because it is prime.' : `Smaller multiples like ${2 * i} were already crossed out by a smaller prime.`),
          table: sieveTable(cls),
          vars: { i, 'i * i': i * i, limit }
        });
      }
      i++;
    }
    const primes = T.range(limit + 1).filter(number => isPrime[number]);
    frames.push({
      note: `Next is i = ${i}, but ${i} × ${i} = ${i * i} is more than ${limit}, so we stop. Every non-prime up to ${limit} has a factor smaller than ${i}, so it is already crossed out. Everything still standing is prime: <b>${primes.length ? primes.join(', ') : 'none'}</b> (green).`,
      table: sieveTable(baseCls(limit)),
      vars: { i, 'i * i': i * i, limit }
    });

    // the count picture: two rows per group of ten (the number, then count[number] under it)
    const count = Array(limit + 1).fill(null);
    function countTable(extra) {
      const cells = [], rowLabels = [], cls = {};
      for (let row = 0; row < rows; row++) {
        const numbers = T.range(10).map(col => row * 10 + col).filter(number => number <= limit);
        cells.push(numbers);
        cells.push(numbers.map(number => (count[number] !== null ? count[number] : '')));
        rowLabels.push('number', 'count');
        T.range(10).forEach(col => { if (row * 10 + col <= limit && isPrime[row * 10 + col]) cls[(2 * row) + ',' + col] = 'ok'; });
      }
      (extra || []).forEach(([number, line, c]) => { cls[(2 * Math.floor(number / 10) + line) + ',' + (number % 10)] = c; });
      return { title: 'count[number] = primes from 1 to number', rowLabels, cells, cls };
    }

    count[0] = 0;
    frames.push({
      note: 'Now we build <code>count[number]</code> = how many primes there are from 1 to number. <code>count[0] = 0</code>. The rule: if the number is prime, <code>count[number] = count[number − 1] + 1</code>; otherwise <code>count[number] = count[number − 1]</code>.',
      table: countTable([[0, 1, 'cur']]),
      vars: { number: 0, 'count[number]': 0 }
    });
    const oneByOne = limit <= 12 ? limit : 10;
    for (let number = 1; number <= oneByOne; number++) {
      count[number] = count[number - 1] + (isPrime[number] ? 1 : 0);
      frames.push({
        note: isPrime[number]
          ? `${number} is prime, so the count goes up: count[${number}] = count[${number - 1}] + 1 = ${count[number - 1]} + 1 = <b>${count[number]}</b>.`
          : `${number} is not prime, so the count stays: count[${number}] = count[${number - 1}] = <b>${count[number]}</b>.`,
        table: countTable([[number, 1, 'cur'], [number - 1, 1, 'cmp']]),
        vars: { number, 'count[number]': count[number] }
      });
    }
    for (let start = oneByOne + 1; start <= limit; start = Math.floor(start / 10) * 10 + 10) {
      const end = Math.min(limit, Math.floor(start / 10) * 10 + 9);
      for (let number = start; number <= end; number++) count[number] = count[number - 1] + (isPrime[number] ? 1 : 0);
      const found = primes.filter(p => p >= start && p <= end);
      const extra = T.range(end - start + 1).map(step => [start + step, 1, 'cur']);
      frames.push({
        note: `The same rule for ${start === end ? start : start + ' to ' + end}: the count goes up by 1 only at ${found.length ? 'the green numbers (' + found.join(', ') + ')' : 'green numbers, and there are none here'}. So count[${end}] = <b>${count[end]}</b>.`,
        table: countTable(extra),
        vars: { number: end, 'count[number]': count[end] }
      });
    }

    const answers = [];
    queries.forEach(([low, high]) => {
      const answer = count[high] - count[low - 1];
      answers.push(answer);
      const extra = [];
      for (let number = low; number <= high; number++) extra.push([number, 0, isPrime[number] ? 'ans' : 'win']);
      extra.push([low - 1, 1, 'cmp'], [high, 1, 'cur']);
      const inside = primes.filter(p => p >= low && p <= high);
      frames.push({
        note: `The query from ${low} to ${high} (low = ${low}, high = ${high}). Primes from 1 to ${high}: count[${high}] = ${count[high]}. ` +
          (low === 1 ? 'Nothing comes before low = 1, so we subtract count[0] = 0. ' : `Primes from 1 to ${low - 1} (just before low): count[${low - 1}] = ${count[low - 1]}. `) +
          `So count[high] − count[low − 1] = ${count[high]} − ${count[low - 1]} = <b>${answer}</b> ${answer === 1 ? 'prime lies' : 'primes lie'} from ${low} to ${high}${inside.length ? ': ' + inside.join(', ') : ''}. One subtraction, no loop.`,
        table: countTable(extra),
        vars: { low, high, 'count[high]': count[high], 'count[low - 1]': count[low - 1], answer }
      });
    });

    frames.push({
      note: `Every query took one subtraction. The program prints the answers one per line: ${answers.join(', ')}.`,
      table: countTable(),
      vars: { queries: queries.length },
      done: true,
      result: answers.join(', ')
    });
    return frames;
  }
});
