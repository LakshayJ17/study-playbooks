TRACE.register('knapsack', {
  inputs: [
    { id: 'capacity', label: 'capacity (the bag holds at most this many kg)', value: '4' },
    { id: 'weights', label: 'weights', value: '4 5 1' },
    { id: 'values', label: 'values', value: '1 2 3' }
  ],
  run(inp, T) {
    const capacity = T.int(inp.capacity, 'capacity');
    const weights = T.ints(inp.weights, 'weights');
    const values = T.ints(inp.values, 'values');
    T.check(weights.length === values.length, 'Give one value for every weight (the two lists need the same length).');
    T.check(weights.length >= 1, 'Give at least one item.');
    T.check(capacity >= 0 && capacity <= 10, 'Use a capacity from 0 to 10 so the boxes fit on screen.');
    T.check(weights.length <= 5, 'Use 5 items or fewer so the steps stay readable.');
    T.check(weights.every(weight => weight > 0) && values.every(value => value >= 0), 'Weights must be positive and values must not be negative.');

    const n = weights.length;
    const best = Array(capacity + 1).fill(0);   // the code's one row
    const rows = [[...best]];                    // copies of best after each item, only for the picture
    const rowLabels = ['start'];
    const frames = [];
    const LABEL = 'best (box number = room)';

    function history(cls) {
      return {
        title: 'best after each item (the code keeps only the newest row)',
        rowLabels: [...rowLabels],
        colLabels: T.range(capacity + 1).map(room => 'room ' + room),
        cells: rows.map(row => [...row]),
        cls: cls || {}
      };
    }

    frames.push({
      note: `There ${n === 1 ? 'is 1 item' : 'are ' + n + ' items'} (weights ${weights.join(', ')} kg; values ${values.join(', ')}) and a bag that holds at most ${capacity} kg. Each item is taken once or not at all, and we want the largest total value that fits. The list best has capacity + 1 = ${capacity + 1} boxes, best[0] to best[${capacity}]. best[room] = the best total value that fits in a bag with that much room, using the items added so far. No items yet, so every box is 0.`,
      arrays: [{ label: LABEL, values: [...best] }],
      table: history(),
      vars: { n, capacity }
    });

    for (let i = 0; i < n; i++) {
      if (weights[i] > capacity) {
        frames.push({
          note: `Now we add item ${i}: weight ${weights[i]} kg, value ${values[i]}. The loop would run room from ${capacity} down to ${weights[i]}, but ${capacity} is already below ${weights[i]}, so it does not run at all. This item fits in no bag, so best stays the same.`,
          arrays: [{ label: LABEL, values: [...best] }],
          table: history(),
          vars: { i, 'weights[i]': weights[i], 'values[i]': values[i] }
        });
      } else {
        frames.push({
          note: `Now we add item ${i}: weight ${weights[i]} kg, value ${values[i]}. For each room we choose: leave it (keep best[room]) or take it. The loop runs room from ${capacity} down to ${weights[i]}. Going down means every box it reads still holds the value from before this item, so the item is never taken twice.`,
          arrays: [{ label: LABEL, values: [...best] }],
          table: history(),
          vars: { i, 'weights[i]': weights[i], 'values[i]': values[i] }
        });
        for (let room = capacity; room >= weights[i]; room--) {
          const rest = room - weights[i];
          const take = best[rest] + values[i];
          const old = best[room];
          const cls = {};
          for (let j = room + 1; j <= capacity; j++) cls[j] = 'win';
          cls[rest] = 'cmp';
          cls[room] = 'cur';
          let note = `room = ${room}: if we take item ${i}, the room left for the earlier items is ${room} &minus; ${weights[i]} = ${rest}, and they are worth at most best[${rest}] = ${best[rest]} there. So take = ${best[rest]} + ${values[i]} = ${take}. `;
          if (take > old) {
            best[room] = take;
            note += `${take} is more than leaving it (best[${room}] = ${old}), so best[${room}] becomes ${take}.`;
          } else {
            note += `${take} is not more than leaving it (best[${room}] = ${old}), so best[${room}] stays ${old}.`;
          }
          frames.push({
            note,
            arrays: [{ label: LABEL, values: [...best], cls, ptrs: { [room]: 'room' } }],
            table: history(),
            vars: { i, room, 'room left': rest, take, 'best[room]': best[room] }
          });
        }
      }
      rows.push([...best]);
      rowLabels.push(`after item ${i} (weight ${weights[i]}, value ${values[i]})`);
      let below = '';
      if (weights[i] <= capacity) {
        const boxes = weights[i] === 1 ? 'Box best[0] was' : `Boxes best[0] to best[${weights[i] - 1}] were`;
        below = ` ${boxes} not touched: a bag with less than ${weights[i]} room cannot hold this item, so leaving it is the only choice.`;
      }
      frames.push({
        note: `Item ${i} is done. best is now [${best.join(', ')}], the new row in the table.${below}`,
        arrays: [{ label: LABEL, values: [...best] }],
        table: history({ [`${rows.length - 1},0`]: 'cur' }),
        vars: { i }
      });
    }

    // which items were taken: a row that differs from the row above at this room means that item was taken
    const taken = [];
    const cls = {};
    let room = capacity;
    for (let row = n; row >= 1; row--) {
      if (rows[row][room] !== rows[row - 1][room]) {
        taken.push(row - 1);
        cls[`${row},${room}`] = 'ans';
        room -= weights[row - 1];
      } else {
        cls[`${row},${room}`] = 'win';
      }
    }
    taken.reverse();
    const list = taken.length ? taken.map(item => 'item ' + item).join(', ') : 'none';
    frames.push({
      note: `The answer is best[capacity] = best[${capacity}] = ${best[capacity]}. (Which items? Walk up the table from the last row: where a row differs from the one above, that item was taken: ${list}.)`,
      arrays: [{ label: LABEL, values: [...best], cls: { [capacity]: 'ans' } }],
      table: history(cls),
      vars: { 'best[capacity]': best[capacity], taken: list },
      done: true,
      result: String(best[capacity])
    });
    return frames;
  }
});
