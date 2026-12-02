TRACE.register('first-call', {
  inputs: [
    { id: 'sys', label: 'System prompt (tokens)', value: '200' },
    { id: 'user', label: 'Each of your questions (tokens)', value: '50' },
    { id: 'reply', label: 'Each reply (tokens)', value: '150' },
    { id: 'turns', label: 'Number of turns', value: '5' }
  ],
  run(inp, T) {
    const sys = T.int(inp.sys, 'System prompt');
    const user = T.int(inp.user, 'Questions');
    const reply = T.int(inp.reply, 'Replies');
    const turns = T.int(inp.turns, 'Number of turns');
    T.check(sys >= 0 && user >= 1 && reply >= 1, 'Use 0 or more tokens for the system prompt and at least 1 for questions and replies.');
    T.check(sys <= 100000 && user <= 100000 && reply <= 100000, 'Keep each size at 100,000 tokens or fewer.');
    T.check(turns >= 1 && turns <= 8, 'Use between 1 and 8 turns so the steps stay readable.');

    const PRICES = [
      ['small model', 0.10, 0.50], ['medium model', 2, 10], ['large model', 4, 20]
    ];
    const comma = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const money = x => '$' + T.r(x, x >= 0.01 ? 4 : 5);
    const large = (i, o) => i * 4 / 1e6 + o * 20 / 1e6;
    const QUESTIONS = ['What is a token?', 'How do I count them?', 'Why does the cost grow?', 'Can I make it cheaper?',
      'Show me an example.', 'What should I read next?', 'One more question, please.', 'Thanks, that helps.'];

    const frames = [];
    const sysMsg = { role: 'system', title: `system prompt · ${comma(sys)} tokens`, text: 'The role and rules for the whole chat.' };
    // history of the conversation as message boxes; earlier turns are faded
    const history = (k, withReply) => {
      const list = [Object.assign({}, sysMsg, { cls: k > 1 ? 'dim' : '' })];
      for (let j = 1; j <= k; j++) {
        list.push({ role: 'user', title: `you · question ${j} · ${comma(user)} tokens`, text: QUESTIONS[j - 1], cls: j < k ? 'dim' : (withReply ? '' : 'cur') });
        if (j < k || withReply) list.push({ role: 'assistant', title: `assistant · reply ${j} · ${comma(reply)} tokens`, text: `(reply ${j})`, cls: j < k ? 'dim' : 'ok' });
      }
      return list;
    };

    frames.push({
      note: `The API remembers nothing between calls. To chat, your program keeps every message in a list and sends the <b>whole list</b> each turn. It starts with the system prompt: ${comma(sys)} tokens.`,
      msgs: [sysMsg], msgsLabel: 'what your program keeps',
      vars: { 'system prompt': sys, question: user, reply, turns }
    });

    const perTurn = [];
    let totalIn = 0, totalOut = 0, cost = 0;
    for (let k = 1; k <= turns; k++) {
      const earlier = (k - 1) * (user + reply);
      const sent = sys + earlier + user;
      perTurn.push(sent);
      totalIn += sent;
      const bars = { label: 'input tokens sent, per turn', items: perTurn.map((v, i) => ({ k: `turn ${i + 1}`, v, show: comma(v), cls: i === k - 1 ? 'cur' : '' })) };
      frames.push({
        note: k === 1
          ? `Turn 1: send the system prompt (${comma(sys)}) + your question (${comma(user)}) = <b>${comma(sent)} input tokens</b>.`
          : `Turn ${k}: send the system prompt (${comma(sys)}) + ${k - 1} earlier question${k > 2 ? 's' : ''} and repl${k > 2 ? 'ies' : 'y'} (${k - 1} × ${comma(user + reply)} = ${comma(earlier)}) + the new question (${comma(user)}) = <b>${comma(sent)} input tokens</b>.`,
        msgs: history(k, false), msgsLabel: `request ${k}: everything below is sent`,
        bars, vars: { 'input this turn': sent, 'input so far': totalIn }
      });
      totalOut += reply;
      const turnCost = large(sent, reply);
      cost += turnCost;
      frames.push({
        note: `The reply is ${comma(reply)} output tokens. On the example large model ($4 in, $20 out per million) this turn costs ${comma(sent)} × $4/1M + ${comma(reply)} × $20/1M = <b>${money(turnCost)}</b>. The reply joins the list, so the next turn sends ${comma(user + reply)} more tokens.`,
        msgs: history(k, true), msgsLabel: `after reply ${k}`,
        bars, vars: { 'cost this turn': money(turnCost), 'cost so far': money(cost) }
      });
    }

    const growth = turns > 1 ? ` The last turn alone sent ${comma(perTurn[turns - 1])} tokens, ${T.r(perTurn[turns - 1] / perTurn[0], 2)} times the first.` : '';
    frames.push({
      note: `Over ${turns} turn${turns > 1 ? 's' : ''} you sent <b>${comma(totalIn)} input tokens</b> and received ${comma(totalOut)} output tokens.${growth} Input grows every turn because the history is sent again.`,
      bars: { label: 'input tokens sent, per turn', items: perTurn.map((v, i) => ({ k: `turn ${i + 1}`, v, show: comma(v), cls: 'win' })) },
      vars: { 'total input': totalIn, 'total output': totalOut }
    });

    const items = PRICES.map(([name, pin, pout]) => {
      const c = totalIn * pin / 1e6 + totalOut * pout / 1e6;
      return { k: name, v: T.r(c * 1000, 3), show: money(c), cls: name === 'large model' ? 'ans' : '' };
    });
    frames.push({
      note: `The same chat at each example price level: ${comma(totalIn)} × input price + ${comma(totalOut)} × output price, per million tokens. On the large model: ${comma(totalIn)} × $4/1M + ${comma(totalOut)} × $20/1M = <b>${money(cost)}</b>. The small model is about 40 times cheaper.`,
      bars: { label: 'cost of the whole chat (US dollars)', items },
      vars: { 'total input': totalIn, 'total output': totalOut },
      done: true, result: `${money(cost)} on the large model`, resultLabel: 'Whole chat'
    });
    return frames;
  }
});
