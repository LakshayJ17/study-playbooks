TRACE.register('network-delay', {
  inputs: [
    { id: 'n', label: 'n (computers 1 to n)', value: '5' },
    { id: 'source', label: 'source (the computer that sends the signal)', value: '1' },
    { id: 'cables', label: 'cables "sender receiver delay", one per line', value: '1 2 4\n1 3 1\n3 2 2\n2 4 1\n3 4 5\n4 5 3\n3 5 9', type: 'textarea', rows: 7 }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'n');
    T.check(n >= 1 && n <= 8, 'Use 1 to 8 nodes so the steps stay readable.');
    const source = T.int(inp.source, 'source');
    T.check(source >= 1 && source <= n, `source must be a computer from 1 to ${n}.`);
    const lines = T.lines(inp.cables);
    T.check(lines.length <= 14, 'Use 14 cables or fewer.');
    const cables = T.range(n + 1).map(() => []);   // cables[sender] = list of [receiver, delay]
    lines.forEach(line => {
      const cable = T.ints(line, 'Each cable');
      T.check(cable.length === 3, `"${line}" should be three numbers: sender receiver delay.`);
      T.check(cable[0] >= 1 && cable[0] <= n && cable[1] >= 1 && cable[1] <= n, `Computers must be from 1 to ${n}.`);
      T.check(cable[2] >= 1, 'Each delay must be at least 1.');
      cables[cable[0]].push([cable[1], cable[2]]);
    });

    const INF = Infinity;
    const arrival = Array(n + 1).fill(INF);   // arrival[node] = the earliest time we know the signal reaches node
    arrival[source] = 0;
    let heap = [[0, source]];
    const settled = new Set();
    const frames = [];
    const show = time => (time === INF ? '∞' : time);
    const colLabels = T.range(n).map(node => String(node + 1));
    function table(cls) {
      return { title: 'arrival[node] = earliest known time at that computer', rowLabels: ['arrival'], colLabels, cells: [arrival.slice(1).map(show)], cls: cls || {} };
    }
    function heapArr(hl) {
      const sorted = [...heap].sort((one, other) => one[0] - other[0] || one[1] - other[1]);
      return { label: 'heap (time, node), shown smallest first', values: sorted.map(([time, node]) => `(${time}, ${node})`), idx: false, cls: hl || {} };
    }

    frames.push({
      note: `Computer ${source} sends a signal at time 0. Each one-way cable passes it on after its delay. We want the time when the last computer gets it. arrival[node] is the earliest time we know for each computer: arrival[${source}] = 0, and every other one is ∞ (not reached yet). The heap holds (time, computer) pairs and always hands out the smallest time first.`,
      arrays: [heapArr({ 0: 'cur' })],
      table: table({ ['0,' + (source - 1)]: 'ok' }),
      vars: { source }
    });

    while (heap.length) {
      heap.sort((one, other) => one[0] - other[0] || one[1] - other[1]);
      const [time, node] = heap.shift();
      if (time > arrival[node]) {
        frames.push({
          note: `Take (${time}, ${node}) out of the heap. But arrival[${node}] is already ${arrival[node]}, earlier than ${time}: computer ${node} was reached sooner, so this old entry is skipped.`,
          arrays: [heapArr()],
          table: table({ ['0,' + (node - 1)]: 'dim' }),
          vars: { time, node, 'arrival[node]': arrival[node] }
        });
        continue;
      }
      settled.add(node);
      const parts = [];
      const cls = {};
      settled.forEach(done => { cls['0,' + (done - 1)] = 'dim'; });
      cls['0,' + (node - 1)] = 'cur';
      for (const [receiver, delay] of cables[node]) {
        if (time + delay < arrival[receiver]) {
          parts.push(`the cable to computer ${receiver} takes ${delay}: ${time} + ${delay} = ${time + delay}, earlier than ${show(arrival[receiver])}, so arrival[${receiver}] = ${time + delay}`);
          arrival[receiver] = time + delay;
          heap.push([arrival[receiver], receiver]);
          cls['0,' + (receiver - 1)] = 'ok';
        } else {
          parts.push(`the cable to computer ${receiver} takes ${delay}: ${time} + ${delay} = ${time + delay}, not earlier than ${arrival[receiver]}, so no change`);
        }
      }
      frames.push({
        note: (settled.size === 1
          ? `Take (${time}, ${node}) out of the heap: computer ${node} has the signal at time ${time}, and nothing can beat that, because cables only add time. `
          : `Take (${time}, ${node}) out of the heap. It has the smallest time there, and cables only add time, so computer ${node} is final at time ${time}. `) +
          (parts.length ? `Try its cables: ${parts.join('; ')}.` : 'It has no cables going out.'),
        arrays: [heapArr()],
        table: table(cls),
        vars: { time, node }
      });
    }

    const reached = arrival.slice(1).every(time => time < INF);
    const last = reached ? Math.max(...arrival.slice(1)) : -1;
    const finalCls = {};
    if (reached) finalCls['0,' + (arrival.slice(1).indexOf(last))] = 'ans';
    else arrival.slice(1).forEach((time, position) => { if (time === INF) finalCls['0,' + position] = 'bad'; });
    frames.push({
      note: reached
        ? `The heap is empty, so every arrival time is final. The last computer to get the signal gets it at time max(arrival) = ${last}. Print ${last}.`
        : `The heap is empty, but some computer still has arrival ∞: no cable route leads there. Print -1.`,
      arrays: [heapArr()],
      table: table(finalCls),
      vars: { last },
      done: true,
      result: String(last)
    });
    return frames;
  }
});
