TRACE.register('next-greater', {
  inputs: [
    { id: 'numbers', label: 'numbers', value: '4 5 2 25' }
  ],
  run(inp, T) {
    const numbers = T.ints(inp.numbers, 'Numbers');
    T.check(numbers.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');

    const n = numbers.length;
    const answer = Array(n).fill(-1);    // like the code: -1 until a bigger number shows up
    const stack = [];
    const frames = [];
    const answered = {};

    function snap(note, curIdx, extraCls) {
      const cls = {};
      for (const position in answered) cls[position] = 'dim';
      stack.forEach(position => { cls[position] = 'win'; });
      Object.assign(cls, extraCls || {});
      if (curIdx != null) cls[curIdx] = 'cur';
      const answerCls = {};
      for (const position in answered) answerCls[position] = 'ok';
      return {
        note,
        arrays: [
          { label: 'numbers', values: [...numbers], cls, ptrs: curIdx != null ? { [curIdx]: 'i' } : {} },
          { label: 'answer', values: [...answer], cls: answerCls }
        ],
        stack: { label: 'stack (position: value, still waiting)', values: stack.map(position => `${position}: ${numbers[position]}`) },
        vars: { i: curIdx == null ? '-' : curIdx }
      };
    }

    frames.push(snap(`For each number in ${numbers.join(' ')}, we want the first bigger number to its right, or -1. Instead of looking right, each number waits until a bigger one arrives. answer starts as all -1 ("no bigger number yet"). The stack holds the positions still waiting; it starts empty. Teal boxes mean "still waiting".`, null));

    for (let i = 0; i < n; i++) {
      frames.push(snap(`Position ${i}: the number ${numbers[i]} arrives. It may be the answer for numbers still waiting, so check the top of the stack (the newest waiting number).`, i));
      while (stack.length && numbers[stack[stack.length - 1]] < numbers[i]) {
        const top = stack.pop();
        answer[top] = numbers[i];
        answered[top] = true;
        frames.push(snap(`The top of the stack is position ${top}, which holds ${numbers[top]}. That is smaller than ${numbers[i]}, so ${numbers[i]} is the first bigger number after it: take position ${top} off the stack and set answer[${top}] = ${numbers[i]}.`, i));
      }
      if (stack.length) {
        const top = stack[stack.length - 1];
        stack.push(i);
        frames.push(snap(`The top of the stack is position ${top}, which holds ${numbers[top]}. That is not smaller than ${numbers[i]}, so we stop: older waiting numbers are even bigger. Put position ${i} on the stack: ${numbers[i]} now waits for its own bigger number.`, i));
      } else {
        stack.push(i);
        frames.push(snap(`The stack is empty, so nobody else is waiting. Put position ${i} on the stack: ${numbers[i]} now waits for its own bigger number.`, i));
      }
    }

    const left = [...stack];
    left.forEach(position => { answered[position] = true; });   // their answer is still the -1 we started with
    const final = snap(left.length
      ? (left.length === 1
        ? `We reached the end. Position ${left[0]} is still on the stack, so nothing bigger came after it. Its answer stays -1.`
        : `We reached the end. Positions ${left.join(', ')} are still on the stack, so nothing bigger came after them. Their answer stays -1.`)
      : 'We reached the end and nobody is left waiting.', null);
    final.done = true;
    final.result = answer.join(' ');
    frames.push(final);
    return frames;
  }
});
