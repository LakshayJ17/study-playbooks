TRACE.register('evals', {
  inputs: [
    {
      id: 'cases', label: 'Test cases: ticket | expected label (fees, exams, hostel or other)', type: 'textarea', rows: 6,
      value: [
        'I paid my semester fee twice, please return the extra amount. | fees',
        'When will the end-semester exam timetable come out? | exams',
        'The fan in my hostel room is not working. | hostel',
        'How do I apply for re-evaluation of my maths paper? | exams',
        'Can I pay the hostel fee in two parts? | fees',
        'My library card is lost. | other',
        'Mess food made me sick before my exam. | hostel',
        'Which room is my exam in? | exams',
        'Phone charger stolen from my hostel room. | hostel',
        ' | other'
      ].join('\n')
    }
  ],
  run(inp, T) {
    const LABELS = ['fees', 'exams', 'hostel', 'other'];
    // The same two rule-based systems as lab 19_eval_harness.py. Each returns [label, keyword that decided it].
    const RULES = {
      v1: [['exams', ['exam']], ['hostel', ['hostel']], ['fees', ['fee']]],
      v2: [['fees', ['fee', 'refund', 'charge']], ['hostel', ['hostel', 'mess', 'room']], ['exams', ['exam', 'marks', 're-evaluation']]]
    };
    const classify = (rules, ticket) => {
      const t = ticket.toLowerCase();
      for (const [label, keys] of rules) {
        const k = keys.find(w => t.includes(w));
        if (k) return [label, k];
      }
      return ['other', null];
    };
    const raw = String(inp.cases == null ? '' : inp.cases).split(/\r?\n/).filter(l => l.trim());
    T.check(raw.length >= 1, 'Type at least one test case, like: My fan is broken | hostel');
    T.check(raw.length <= 12, 'Use 12 test cases or fewer so the steps stay readable.');
    const cases = raw.map((line, i) => {
      const bar = line.lastIndexOf('|');
      T.check(bar >= 0, `Line ${i + 1} needs a "|" between the ticket and the expected label.`);
      const ticket = line.slice(0, bar).trim();
      const expected = line.slice(bar + 1).trim().toLowerCase();
      T.check(LABELS.includes(expected), `Line ${i + 1}: the expected label must be one of ${LABELS.join(', ')}.`);
      T.check(ticket.length <= 80, `Line ${i + 1}: keep each ticket to 80 characters or fewer.`);
      return { ticket, expected };
    });

    // True when the keyword only appears inside a longer word, like "charge" inside "charger".
    const insideWord = (ticket, key) => !ticket.toLowerCase().split(/[^a-z-]+/).includes(key);
    const n = cases.length;
    const short = t => (t ? (t.length > 34 ? t.slice(0, 32) + '...' : t) : '(empty)');
    const cells = cases.map(c => [short(c.ticket), c.expected, '', '']);
    const tbl = cls => ({ title: 'test set, graded by exact match', colLabels: ['ticket', 'expected', 'v1', 'v2'], rowLabels: cases.map((_, i) => i + 1), cells: T.clone(cells), cls });
    const frames = [{
      note: `A test set of ${n} cases, each with the right answer written down <b>before</b> we run anything. v1 checks exam, then hostel, then fee. v2 checks money words first (fee, refund, charge), then hostel words (hostel, mess, room), then exam words.`,
      table: tbl({})
    }];
    const cls = {};
    let s1 = 0, s2 = 0;
    const res = [];
    cases.forEach((c, i) => {
      const [a, ka] = classify(RULES.v1, c.ticket);
      const [b, kb] = classify(RULES.v2, c.ticket);
      const ok1 = a === c.expected, ok2 = b === c.expected;
      s1 += ok1; s2 += ok2;
      res.push([ok1, ok2]);
      cells[i][2] = `${a} ${ok1 ? 'pass' : 'FAIL'}`;
      cells[i][3] = `${b} ${ok2 ? 'pass' : 'FAIL'}`;
      Object.keys(cls).forEach(k => { if (cls[k] === 'cur') delete cls[k]; });
      cls[`${i},0`] = 'cur';
      cls[`${i},2`] = ok1 ? 'ok' : 'bad';
      cls[`${i},3`] = ok2 ? 'ok' : 'bad';
      const why = (label, key) => (key ? `found "${key}" → ${label}` : `no keyword → ${label}`);
      let extra = '';
      if (!ok1 && ok2) extra = ' v2 <b>fixes</b> this case.';
      if (ok1 && !ok2) extra = ' v2 <b>breaks</b> a case that v1 got right: a regression.';
      const hidden = [ka, kb].filter((k, j) => k && (j === 0 || k !== ka) && insideWord(c.ticket, k));
      if (hidden.length) extra += ` Careful: "${hidden[0]}" was found inside a longer word.`;
      frames.push({
        note: `Case ${i + 1}: "${short(c.ticket)}" should be <b>${c.expected}</b>. v1 ${why(a, ka)} (${ok1 ? 'pass' : 'fail'}); v2 ${why(b, kb)} (${ok2 ? 'pass' : 'fail'}).${extra}`,
        table: tbl(T.clone(cls)),
        vars: { 'v1 score': `${s1} of ${i + 1}`, 'v2 score': `${s2} of ${i + 1}` }
      });
    });

    const fixed = res.map((r, i) => (!r[0] && r[1] ? i + 1 : 0)).filter(Boolean);
    const broken = res.map((r, i) => (r[0] && !r[1] ? i + 1 : 0)).filter(Boolean);
    const pct = s => T.r(100 * s / n, 1);
    Object.keys(cls).forEach(k => { if (cls[k] === 'cur') delete cls[k]; });
    frames.push({
      note: `v1: ${s1} of ${n} = <b>${pct(s1)}%</b>. v2: ${s2} of ${n} = <b>${pct(s2)}%</b>. ` +
        `v2 fixed ${fixed.length ? 'cases ' + fixed.join(', ') : 'nothing'} and broke ${broken.length ? 'cases ' + broken.join(', ') : 'nothing'}. ` +
        (broken.length ? 'The total alone hides those regressions: read them before you ship.' : 'No regressions on this test set.'),
      table: tbl(cls),
      bars: { label: 'accuracy on the same cases', max: 100, items: [{ k: 'v1', v: pct(s1), show: `${pct(s1)}%`, cls: s1 >= s2 ? 'win' : '' }, { k: 'v2', v: pct(s2), show: `${pct(s2)}%`, cls: s2 >= s1 ? 'win' : '' }] },
      vars: { fixed: fixed.length, broken: broken.length },
      done: true, result: `v1 ${pct(s1)}%, v2 ${pct(s2)}%`, resultLabel: 'Accuracy'
    });
    return frames;
  }
});
