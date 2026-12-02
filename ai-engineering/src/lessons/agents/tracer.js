TRACE.register('agents', {
  inputs: [
    { id: 'task', label: 'Task from the user', value: 'I am student S102. Plan my revision for the next 3 days.' },
    {
      id: 'steps', label: 'What the model does each step: tool(input) -> result, or answer: text', type: 'textarea', rows: 4,
      value: 'get_pending_lessons(S102) -> S102 has 3 lessons left: Attention and the Transformer (45 min), Embeddings (40 min), RAG (40 min).\n' +
        'get_free_time(3) -> Free time: Monday 60 min, Tuesday 30 min, Wednesday 60 min.\n' +
        'save_plan(Mon: Attention; Tue: Embeddings part 1; Wed: Embeddings part 2, RAG) -> Saved plan.\n' +
        'answer: Your plan is saved. Monday: Attention. Tuesday: the first 30 minutes of Embeddings. Wednesday: the rest of Embeddings, then RAG.'
    },
    { id: 'max', label: 'Step budget (most model calls allowed)', value: '6' }
  ],
  run(inp, T) {
    const task = T.str(inp.task);
    T.check(task !== '', 'Type a task for the agent.');
    const lines = T.lines(inp.steps);
    T.check(lines.length >= 1, 'Type at least one step, like: answer: Here is your plan.');
    T.check(lines.length <= 10, 'Use 10 steps or fewer so the player stays readable.');
    const max = T.int(inp.max, 'The step budget');
    T.check(max >= 1 && max <= 10, 'Give a step budget from 1 to 10.');
    const steps = lines.map((line, i) => {
      const a = line.match(/^answer\s*:\s*(.+)$/i);
      if (a) return { answer: a[1] };
      const t = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*\((.*)\)\s*->\s*(.+)$/);
      T.check(t, `Line ${i + 1} should look like "tool_name(input) -> result" or "answer: text".`);
      return { name: t[1], args: t[2].trim(), result: t[3].trim() };
    });

    const msgs = [
      { role: 'system', title: 'system', text: 'You are a study planner. Use the tools, save a short plan, then reply with it.' },
      { role: 'user', title: 'user', text: task }
    ];
    const conv = () => msgs.map(m => Object.assign({}, m, { cls: m.cls === 'cur' ? '' : m.cls }));
    let sent = 0;
    const v = n => ({ step: `${n} of ${max}`, 'messages in conversation': msgs.length, 'messages sent so far': sent });
    const frames = [{
      note: `The loop starts with the task and a list of tools. Your code, not the model, enforces a <b>step budget of ${max}</b>: at most ${max} calls to the model.`,
      msgsLabel: 'the conversation', msgs: conv(),
      vars: v(0)
    }];

    let last = null;
    for (let s = 0; s < steps.length; s++) {
      const st = steps[s];
      const stepNo = s + 1;
      if (stepNo > max) {
        frames.push({
          note: `The budget of ${max} steps is used up, but the model still has not answered. Stop here instead of looping forever, and tell the user what was done so far. A stuck agent otherwise keeps spending money.`,
          msgsLabel: 'the conversation', msgs: conv(),
          vars: v(max),
          done: true, result: `stopped by the budget after ${max} steps`, resultLabel: 'Agent'
        });
        return frames;
      }
      const count = msgs.length;   // the system message is the first item in the list
      sent += count;
      if (st.answer) {
        msgs.push({ role: 'assistant', title: 'assistant · finish_reason: stop', text: st.answer, cls: 'ans' });
        frames.push({
          note: `Step ${stepNo}: the whole conversation (${count} messages) is sent again. This time the model needs no tool and writes the answer, so there are no tool calls, finish_reason is <b>stop</b> and the loop ends.`,
          msgsLabel: 'the conversation', msgs: conv(),
          vars: v(stepNo),
          done: true, result: `answered in ${stepNo} of ${max} steps`, resultLabel: 'Agent'
        });
        return frames;
      }
      const call = `${st.name}(${st.args})`;
      const repeat = last === call;
      last = call;
      msgs.push({ role: 'assistant', title: 'assistant · finish_reason: tool_calls', text: call, cls: 'cur' });
      frames.push({
        note: `Step ${stepNo}: send the whole conversation (${count} message${count > 1 ? 's' : ''}). The model chooses the next action itself: it asks for <b>${st.name}</b>, so finish_reason is tool_calls.` +
          (repeat ? ' This is the <b>same call as last time</b>: often a sign the agent is stuck, and a good stopping rule.' : ''),
        msgsLabel: 'the conversation', msgs: msgs.slice(),
        vars: v(stepNo)
      });
      msgs.push({ role: 'tool', title: `tool message from your code (${st.name})`, text: st.result, cls: 'ok' });
      frames.push({
        note: `Your code runs ${st.name}, checks its input, and adds the result to the conversation as a <code>tool</code> message with the same id. ` +
          (stepNo < max ? `Then the loop goes round again: ${max - stepNo} step${max - stepNo > 1 ? 's' : ''} left.` : 'That was the last step the budget allows.'),
        msgsLabel: 'the conversation', msgs: conv(),
        vars: v(stepNo)
      });
    }
    frames.push({
      note: `The script ran out before an <b>answer:</b> line. A real model would be asked again (within the budget of ${max}); add an answer line to finish the loop.`,
      msgsLabel: 'the conversation', msgs: conv(),
      vars: v(steps.length),
      done: true, result: 'no answer yet', resultLabel: 'Agent'
    });
    return frames;
  }
});
