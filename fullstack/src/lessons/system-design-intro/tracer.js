TRACE.register('system-design-intro', {
  inputs: [
    { id: 'n', label: 'Number of requests (1 to 30)', value: '10' },
    { id: 'down', label: 'Server that crashes (A, B, C or none)', value: 'B' },
    { id: 'at', label: 'It crashes after request number', value: '4' }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'Number of requests');
    T.check(n >= 1 && n <= 30, 'Use between 1 and 30 requests so the steps stay readable.');
    const d = T.str(inp.down).toUpperCase();
    T.check(['A', 'B', 'C', 'NONE', ''].includes(d), 'Type A, B or C for the server that crashes, or none.');
    const down = ['A', 'B', 'C'].includes(d) ? d : null;
    const at = down ? T.int(inp.at, 'It crashes after request number') : n;
    T.check(at >= 0, 'The crash point should be 0 or more (0 means it is down from the start).');

    const servers = ['A', 'B', 'C'];
    const up = { A: true, B: true, C: true };
    const count = { A: 0, B: 0, C: 0 };
    let next = 0;
    const frames = [];

    const view = (chosen) => {
      const cls = {};
      servers.forEach((s, i) => {
        if (!up[s]) cls[i] = 'bad';
        else if (s === chosen) cls[i] = 'cur';
      });
      return [{ label: 'Servers behind the load balancer', values: servers.map(s => (up[s] ? `${s} · up` : `${s} · down`)), cls }];
    };
    const bars = (chosen) => ({
      label: 'Requests handled so far',
      max: Math.max(1, ...servers.map(s => count[s])),
      items: servers.map(s => ({ k: `Server ${s}`, v: count[s], cls: !up[s] ? 'bad' : s === chosen ? 'cur' : '' }))
    });

    frames.push({
      note: 'Three identical app servers, <b>A</b>, <b>B</b> and <b>C</b>, sit behind one load balancer. <b>Round robin</b> means: give each new request to the next server in turn, A, B, C, A, B, C and so on.',
      arrays: view(null), bars: bars(null), vars: { 'next in turn': 'A' }
    });

    for (let r = 1; r <= n; r++) {
      if (down && up[down] && r === at + 1) {
        up[down] = false;
        frames.push({
          note: `Server <b>${down}</b> crashes. Every few seconds the load balancer sends each server a small <b>health check</b> ("are you alive?"). ${down} stops answering, so it is marked <b>down</b> and taken out of the rotation.`,
          arrays: view(null), bars: bars(null), vars: { 'next in turn': servers[next] }
        });
      }
      const skipped = [];
      let guard = 0;
      while (!up[servers[next]] && guard < 3) { skipped.push(servers[next]); next = (next + 1) % 3; guard++; }
      const chosen = servers[next];
      next = (next + 1) % 3;
      count[chosen]++;
      const why = skipped.length
        ? ` It was <b>${skipped[0]}</b>'s turn, but ${skipped[0]} is down, so the load balancer skips to <b>${chosen}</b>.`
        : ' It was simply its turn.';
      frames.push({
        note: `Request ${r} goes to server <b>${chosen}</b>.${why}`,
        arrays: view(chosen), bars: bars(chosen), vars: { request: r, 'next in turn': servers[next] }
      });
    }

    const summary = servers.map(s => `${s} ${count[s]}`).join(' · ');
    let end = `All ${n} requests were answered. `;
    if (down && !up[down]) {
      end += `${down} handled ${count[down]} before it crashed, and the other two shared the rest. Users saw no errors, because the load balancer stopped sending to ${down}. This is why we run at least two servers. (In real life, a request sent to ${down} in the seconds before the health check noticed may fail; a retry usually covers it.)`;
    } else {
      end += 'With no crash, round robin spreads the load almost evenly.';
    }
    frames.push({
      note: end,
      bars: bars(null), vars: { requests: n },
      done: true, result: summary, resultLabel: 'Requests per server'
    });
    return frames;
  }
});
