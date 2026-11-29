TRACE.register('tool-use', {
  inputs: [
    { id: 'expr', label: 'Sum the model sends to the calculator', value: '23 * 17' },
    { id: 'city', label: 'City the model asks the timetable about', value: 'Pune' }
  ],
  run(inp, T) {
    const expr = T.str(inp.expr);
    const city = T.str(inp.city);
    T.check(expr.length > 0, 'Type a sum for the calculator, for example 23 * 17.');
    T.check(city.length > 0, 'Type a city, for example Pune.');
    T.check(expr.length <= 60 && city.length <= 30, 'Keep the sum under 60 characters and the city under 30.');

    const TIMETABLE = {
      pune: '07:10 Intercity, 10:45 Express, 17:30 Superfast',
      nashik: '06:15 Passenger, 13:20 Express',
      surat: '08:00 Intercity, 19:40 Express'
    };
    // A tiny safe calculator: reads numbers, + - * / and brackets. It never runs code.
    function calc(src) {
      const s = src.replace(/\s+/g, '');
      let i = 0;
      const bad = () => { throw new Error('only numbers, + - * / and brackets are allowed'); };
      function number() {
        const m = /^\d+(\.\d+)?/.exec(s.slice(i));
        if (!m) bad();
        i += m[0].length;
        return Number(m[0]);
      }
      function factor() {
        if (s[i] === '-') { i++; return -factor(); }
        if (s[i] === '(') { i++; const v = sum(); if (s[i] !== ')') bad(); i++; return v; }
        return number();
      }
      function product() {
        let v = factor();
        while (s[i] === '*' || s[i] === '/') {
          const op = s[i++];
          const r = factor();
          if (op === '/' && r === 0) throw new Error('division by zero');
          v = op === '*' ? v * r : v / r;
        }
        return v;
      }
      function sum() {
        let v = product();
        while (s[i] === '+' || s[i] === '-') { const op = s[i++]; const r = product(); v = op === '+' ? v + r : v - r; }
        return v;
      }
      const v = sum();
      if (i !== s.length) bad();
      return T.r(v, 6);
    }
    function runCalc() {
      try { return { text: String(calc(expr)), err: false }; }
      catch (e) { return { text: `Error: ${e.message}. A good input looks like 23 * 17`, err: true }; }
    }
    function runTrains() {
      const key = city.toLowerCase();
      if (TIMETABLE[key]) return { text: `Trains from Mumbai to ${place} today: ${TIMETABLE[key]}`, err: false };
      return { text: `Error: no timetable for '${city}'. Known cities: Nashik, Pune, Surat.`, err: true };
    }

    const story = expr === '23 * 17' && city === 'Pune';
    const h = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');   // notes are HTML
    const place = city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();
    const question = story
      ? '23 students each pay 17 rupees for a shared auto to the station. What is the total, and which trains go from Mumbai to Pune today?'
      : `What is ${expr}, and which trains go from Mumbai to ${city} today?`;
    const toolsMsg = { role: 'system', title: 'tools sent with the request', text: 'calculator(expression): works out + - * / sums.   train_times(city): trains from Mumbai to Pune, Nashik or Surat.' };
    const userMsg = { role: 'user', title: 'user', text: question };
    const use1 = { role: 'assistant', title: 'assistant · tool_use · id toolu_01', text: `calculator {"expression": "${expr}"}` };
    const use2 = { role: 'assistant', title: 'assistant · tool_use · id toolu_02', text: `train_times {"city": "${city}"}` };
    const c = runCalc(), t = runTrains();
    const res1 = { role: 'tool', title: `tool_result for toolu_01${c.err ? ' · is_error: true' : ''}`, text: c.text };
    const res2 = { role: 'tool', title: `tool_result for toolu_02${t.err ? ' · is_error: true' : ''}`, text: t.text };
    const dim = m => Object.assign({}, m, { cls: 'dim' });
    const mark = (m, cls) => Object.assign({}, m, { cls });
    const frames = [];

    frames.push({
      note: 'Your program sends the question <b>and a list of tools</b>. Each tool is only a name, a description and an input schema. The model never sees your code.',
      msgs: [mark(toolsMsg, 'cur'), userMsg], msgsLabel: 'request 1',
      vars: { call: 1, 'tools offered': 2 }
    });
    frames.push({
      note: 'The model cannot do live lookups, and it should not guess a sum. So instead of an answer it replies with two <b>tool_use</b> blocks, each with an id, and <code>stop_reason: "tool_use"</code>. Nothing has run yet.',
      msgs: [dim(toolsMsg), dim(userMsg), mark(use1, 'cur'), mark(use2, 'cur')], msgsLabel: 'reply 1',
      vars: { call: 1, stop_reason: 'tool_use', 'tool calls asked for': 2 }
    });
    frames.push({
      note: c.err
        ? `Your code checks "${h(expr)}" before working anything out, and the calculator cannot do it (${h(c.text.slice(7, c.text.indexOf('.')))}). Instead of crashing, the tool returns a helpful error marked <b>is_error: true</b>. The text never goes to eval.`
        : `Your code runs the calculator on "${h(expr)}" with a safe parser (never eval) and gets <b>${c.text}</b>. The result is labelled with the same id, toolu_01.`,
      msgs: [dim(toolsMsg), dim(userMsg), mark(use1, 'cur'), dim(use2), mark(res1, c.err ? 'bad' : 'ok')], msgsLabel: 'your code, step 1',
      vars: { tool: 'calculator', expression: expr, result: c.text.slice(0, 40) }
    });
    frames.push({
      note: t.err
        ? `"${h(city)}" is not in the small timetable, so the tool returns an error that lists the cities it knows. A clear error lets the model recover instead of inventing trains.`
        : `Your code looks up "${h(city)}" in a small dictionary. It is a plain Python function: the model only chose the input.`,
      msgs: [dim(toolsMsg), dim(userMsg), dim(use1), mark(use2, 'cur'), dim(res1), mark(res2, t.err ? 'bad' : 'ok')], msgsLabel: 'your code, step 2',
      vars: { tool: 'train_times', city, found: !t.err }
    });
    frames.push({
      note: 'Request 2 sends the whole history: the question, the model\'s reply with both tool_use blocks, and <b>one</b> user message holding <b>both</b> tool_result blocks. Each result names the id it answers; a wrong id is rejected.',
      msgs: [dim(toolsMsg), dim(userMsg), dim(use1), dim(use2), { role: 'user', title: 'user · one message, two tool_result blocks', text: `toolu_01: ${c.text}${c.err ? ' (is_error)' : ''}   ·   toolu_02: ${t.text}${t.err ? ' (is_error)' : ''}`, cls: 'cur' }], msgsLabel: 'request 2',
      vars: { call: 2, 'messages sent': 3 }
    });
    const trains = t.err ? 0 : TIMETABLE[city.toLowerCase()].split(',').length;
    const result = c.err ? (t.err ? 'two tool errors' : `calculator error, ${trains} trains`) : (t.err ? `${c.text}, city unknown` : `${c.text} and ${trains} trains`);
    let answer;
    if (!c.err && !t.err) answer = story
      ? `The total is 391 rupees (23 × 17). Trains to Pune today: 07:10 Intercity, 10:45 Express and 17:30 Superfast.`
      : `${expr} = ${c.text}. Trains to ${place}: ${TIMETABLE[city.toLowerCase()]}.`;
    else if (c.err && t.err) answer = 'I could not work out that sum or find that city. Could you send the sum with numbers only, and choose Pune, Nashik or Surat?';
    else if (c.err) answer = `I could not work out "${expr}"; could you write it with numbers and + - * / only? Trains to ${place}: ${TIMETABLE[city.toLowerCase()]}.`;
    else answer = `${expr} = ${c.text}. I have no timetable for ${city}; I only know Pune, Nashik and Surat.`;
    frames.push({
      note: 'With the results in front of it, the model writes the final answer in plain words. This time <code>stop_reason</code> is <b>"end_turn"</b>, so the loop stops. Two API calls in total, each billed for its own tokens.',
      msgs: [dim(userMsg), dim(res1), dim(res2), { role: 'assistant', title: 'assistant · text', text: answer, cls: 'ok' }], msgsLabel: 'reply 2',
      vars: { call: 2, stop_reason: 'end_turn', 'API calls': 2 },
      done: true, result,
      resultLabel: 'Answer used'
    });
    return frames;
  }
});
