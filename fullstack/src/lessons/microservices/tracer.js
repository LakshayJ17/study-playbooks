TRACE.register('microservices', {
  inputs: [
    { id: 'answers', label: 'What the service would answer, call by call (ok or fail)', value: 'ok ok fail ok fail fail fail fail fail fail fail fail ok ok ok ok' },
    { id: 'threshold', label: 'Open after this many failures in a row', value: '3' },
    { id: 'cool', label: 'Stay open for this many calls', value: '3' }
  ],
  run(inp, T) {
    const answers = T.words(inp.answers).map(w => w.toLowerCase());
    T.check(answers.length >= 1, 'Type a list such as: ok ok fail fail fail ok');
    T.check(answers.every(a => a === 'ok' || a === 'fail'), 'Use only the words ok and fail, separated by spaces.');
    T.check(answers.length <= 24, 'Use 24 calls or fewer so the steps stay readable.');
    const threshold = T.int(inp.threshold, 'The failure threshold');
    T.check(threshold >= 1 && threshold <= 10, 'Choose a failure threshold from 1 to 10.');
    const cool = T.int(inp.cool, 'The open time');
    T.check(cool >= 1 && cool <= 10, 'Choose an open time from 1 to 10 calls.');

    let state = 'CLOSED', inARow = 0, openLeft = 0, reached = 0, fast = 0;
    const seen = [];                 // what the caller got for each call so far
    const seenCls = {};
    const frames = [];
    const snapshot = (i) => {
      const svcCls = {};
      answers.forEach((a, j) => {
        if (j < i && seen[j] === 'blocked') svcCls[j] = 'dim';
        else if (j === i) svcCls[j] = 'cur';
        else if (j > i) svcCls[j] = 'dim';
      });
      return [
        { label: 'what the caller got', idx: false, values: seen.slice(), cls: Object.assign({}, seenCls), ptrs: i >= 0 ? { [i]: 'call ' + (i + 1) } : {} },
        { label: 'what the service would have answered', idx: false, values: answers, cls: svcCls }
      ];
    };
    const vars = () => ({ state, 'failures in a row': inARow, 'open: calls left': openLeft, 'reached the service': reached, 'failed fast': fast });

    frames.push({
      note: `The breaker starts <b>CLOSED</b>: every call goes through to the service. It opens after <b>${threshold}</b> failures in a row, stays open for <b>${cool}</b> calls, then lets <b>one trial call</b> through (HALF-OPEN).`,
      arrays: snapshot(-1),
      vars: vars()
    });

    answers.forEach((ans, i) => {
      let note;
      if (state === 'OPEN') {
        const firstBlocked = openLeft === cool;
        openLeft--;
        fast++;
        seen.push('blocked');
        seenCls[i] = 'dim';
        note = firstBlocked
          ? `Call ${i + 1}: the breaker is <b>OPEN</b>, so it fails at once without calling the service. The caller gets an error (or a fallback) immediately instead of waiting for a timeout, and the struggling service gets a rest.`
          : `Call ${i + 1}: still OPEN, rejected at once. ${openLeft ? `${openLeft} more call${openLeft > 1 ? 's' : ''} to wait.` : ''}`;
        if (openLeft === 0) {
          state = 'HALF_OPEN';
          note += ' The open time is over: the next call will be a <b>trial</b>.';
        }
      } else if (state === 'HALF_OPEN') {
        reached++;
        seen.push(ans);
        if (ans === 'ok') {
          state = 'CLOSED'; inARow = 0;
          seenCls[i] = 'ok';
          note = `Call ${i + 1} is the <b>trial</b>. It succeeds, so the service seems healthy again: the breaker goes back to <b>CLOSED</b>.`;
        } else {
          state = 'OPEN'; openLeft = cool;
          seenCls[i] = 'bad';
          note = `Call ${i + 1} is the <b>trial</b>. It fails, so the breaker goes straight back to <b>OPEN</b> for another ${cool} calls. One failed trial is enough.`;
        }
      } else {
        reached++;
        seen.push(ans);
        if (ans === 'ok') {
          seenCls[i] = 'ok';
          note = `Call ${i + 1} goes through and succeeds.${inARow ? ` The run of failures is broken, so the count resets to 0.` : ''}`;
          inARow = 0;
        } else {
          inARow++;
          seenCls[i] = 'bad';
          if (inARow >= threshold) {
            state = 'OPEN'; openLeft = cool;
            note = `Call ${i + 1} fails: that is <b>${inARow} in a row</b>, which reaches the threshold. The breaker <b>opens</b>. For the next ${cool} calls it will not even try the service.`;
          } else {
            note = `Call ${i + 1} goes through and fails. Failures in a row: ${inARow} of ${threshold}.`;
          }
        }
      }
      frames.push({ note, arrays: snapshot(i), vars: vars() });
    });

    const last = frames[frames.length - 1];
    last.note += ` <br>Done: ${reached} of ${answers.length} calls reached the service and ${fast} failed fast, giving the service time to recover.`;
    last.done = true;
    last.result = state;
    last.resultLabel = 'Final state';
    return frames;
  }
});
