TRACE.register('auth', {
  inputs: [
    { id: 'token', label: 'A JWT (header.payload.signature)', type: 'textarea', rows: 4,
      value: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsIm5hbWUiOiJBc2hhIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3OTU5MTA0MDAsImV4cCI6MTc5NTkxMTMwMH0.buanllbr0HxvyPpO-X43_h9LTWzQYJRKMav6vUpCZdk' },
    { id: 'now', label: 'Server clock now, in Unix seconds (try 1795911400)', value: '1795910700' }
  ],
  run(inp, T) {
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const token = T.str(inp.token).replace(/^Bearer\s+/i, '').replace(/\s+/g, '');
    T.check(token.length > 0, 'Paste a JWT: three parts separated by dots.');
    const parts = token.split('.');
    T.check(parts.length === 3, `A JWT has exactly three parts separated by dots. This one has ${parts.length}.`);
    const now = T.int(inp.now, 'The server clock');
    T.check(now >= 0, 'The clock should be 0 or more seconds.');

    const bytesOf = part => {
      T.check(/^[A-Za-z0-9_-]*$/.test(part), 'A JWT part may only use letters, digits, - and _ (the base64url alphabet).');
      let b = part.replace(/-/g, '+').replace(/_/g, '/');
      while (b.length % 4) b += '=';
      let bin;
      try { bin = atob(b); } catch (e) { T.check(false, 'One part is not valid base64url.'); }
      return Uint8Array.from(bin, ch => ch.charCodeAt(0));
    };
    const jsonOf = (part, name) => {
      const text = new TextDecoder().decode(bytesOf(part));
      let obj;
      try { obj = JSON.parse(text); } catch (e) { T.check(false, `The ${name} does not decode to JSON, so this is not a JWT.`); }
      T.check(obj && typeof obj === 'object' && !Array.isArray(obj), `The ${name} should decode to a JSON object.`);
      return { text, obj };
    };
    const when = s => new Date(s * 1000).toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
    const ago = d => {
      const a = Math.abs(d);
      const t = a < 120 ? `${a} seconds` : a < 7200 ? `${Math.round(a / 60)} minutes` : a < 172800 ? `${Math.round(a / 3600)} hours` : `${Math.round(a / 86400)} days`;
      return t;
    };

    const frames = [];
    const partMsgs = cur => [
      { role: 'system', title: 'part 1: header', text: parts[0], cls: cur === 0 ? 'cur' : '' },
      { role: 'tool', title: 'part 2: payload', text: parts[1], cls: cur === 1 ? 'cur' : '' },
      { role: 'assistant', title: 'part 3: signature', text: parts[2] || '(empty)', cls: cur === 2 ? 'cur' : '' }
    ];
    frames.push({
      note: `A JWT is three pieces of text joined by dots: <b>header.payload.signature</b>. This one is ${token.length} characters long. The first two parts are JSON written in <b>base64url</b>, a way to write bytes using only letters, digits, - and _ so the token is safe inside a URL or a header.`,
      msgs: partMsgs(-1),
      vars: { characters: token.length, header: parts[0].length, payload: parts[1].length, signature: parts[2].length }
    });

    const header = jsonOf(parts[0], 'header');
    const alg = header.obj.alg;
    const ALG = { HS256: 'HMAC with SHA-256: one shared secret signs and checks', RS256: 'RSA signature: a private key signs, a public key checks', ES256: 'elliptic-curve signature: private key signs, public key checks', none: 'no signature at all' };
    frames.push({
      note: `Decode part 1, the <b>header</b>. No key is needed: base64url is an encoding, not encryption. It says which algorithm made the signature: <b>${esc(alg === undefined ? '(missing)' : alg)}</b>.`,
      msgs: [Object.assign(partMsgs(0)[0], { text: `${parts[0]}\n\ndecodes to:\n${header.text}` })],
      table: { title: 'header fields', colLabels: ['field', 'value', 'meaning'], cells: Object.entries(header.obj).map(([k, v]) => [k, typeof v === 'string' ? v : JSON.stringify(v), k === 'alg' ? (ALG[v] || 'an algorithm this player does not know') : k === 'typ' ? 'the type of token' : k === 'kid' ? 'which key signed it' : '']) }
    });

    const payload = jsonOf(parts[1], 'payload');
    const CLAIM = { sub: 'subject: who the token is about (the user id)', iat: 'issued at', exp: 'expires at', nbf: 'not valid before', iss: 'issuer: who made the token', aud: 'audience: who the token is for', jti: 'a unique id for this token', name: 'a custom claim added by the app', role: 'a custom claim added by the app', email: 'a custom claim added by the app' };
    const show = (k, v) => (['iat', 'exp', 'nbf'].includes(k) && typeof v === 'number') ? `${v} = ${when(v)}` : (typeof v === 'string' ? v : JSON.stringify(v));
    const rows = Object.entries(payload.obj).slice(0, 12).map(([k, v]) => [k, show(k, v), CLAIM[k] || 'a custom claim']);
    const secretish = Object.keys(payload.obj).filter(k => /pass|secret|pwd|otp|card/i.test(k));
    frames.push({
      note: `Decode part 2, the <b>payload</b>. Its fields are called <b>claims</b>. Anyone holding the token can read them, exactly as we just did, so a JWT must never contain a password or anything secret.${secretish.length ? ` <b>Warning:</b> this one has a field named ${esc(secretish.join(', '))}. Anyone can read it.` : ''}`,
      msgs: [Object.assign(partMsgs(1)[1], { text: `${parts[1]}\n\ndecodes to:\n${payload.text}` })],
      table: { title: 'claims', colLabels: ['claim', 'value', 'meaning'], cells: rows.length ? rows : [['(none)', '', '']] }
    });

    const sigBytes = bytesOf(parts[2]).length;
    frames.push({
      note: alg === 'HS256'
        ? `Part 3, the <b>signature</b>, is ${sigBytes} bytes (HS256 always gives 32). The server made it as HMAC-SHA256(secret, "header.payload"). Change one letter of the header or payload and the correct signature changes completely. This player does not know the secret, so it cannot check the signature; the server can, and Lab 06 does it step by step.`
        : `Part 3, the <b>signature</b>, is ${sigBytes} bytes. ${alg === 'none' ? 'With alg "none" there is no signature, so anyone could have written this token.' : 'It was made with ' + esc(alg) + '. The server checks it with the right key.'} This player cannot check signatures; Lab 06 shows how a server does it.`,
      msgs: [Object.assign(partMsgs(2)[2], { text: `${parts[2] || '(empty)'}\n\n= ${alg === 'HS256' ? 'HMAC-SHA256(secret, part1 + "." + part2)' : 'signature bytes'}, ${sigBytes} bytes` })],
      vars: { 'signature bytes': sigBytes, algorithm: alg === undefined ? '(missing)' : String(alg) }
    });

    const problems = [];
    if (alg === 'none' || alg === undefined) problems.push(`alg is ${alg === undefined ? 'missing' : '"none"'}: a server must reject this token`);
    const exp = payload.obj.exp;
    let status;
    if (typeof exp !== 'number') {
      problems.push('there is no exp claim, so this token never expires');
      status = 'no expiry';
    } else if (now >= exp) {
      status = 'expired';
    } else {
      status = 'not expired';
    }
    const nbf = payload.obj.nbf;
    if (typeof nbf === 'number' && now < nbf) problems.push('nbf is in the future, so the token is not valid yet');
    const left = typeof exp === 'number' ? exp - now : null;
    frames.push({
      note: typeof exp !== 'number'
        ? 'Last check: the time. This token has <b>no exp claim</b>, so a stolen copy would work forever. Real servers refuse tokens without an expiry.'
        : now >= exp
          ? `Last check: the time. The server clock says ${when(now)}, and the token expired at ${when(exp)}, <b>${ago(left)} ago</b>. The server answers 401, and the app uses its refresh token to get a new access token.`
          : `Last check: the time. The server clock says ${when(now)}. The token expires at ${when(exp)}, in <b>${ago(left)}</b>. If the signature also matches, the server trusts the claims: user <b>${esc(payload.obj.sub === undefined ? '?' : payload.obj.sub)}</b>${payload.obj.role !== undefined ? ' with role <b>' + esc(payload.obj.role) + '</b>' : ''}.`,
      table: {
        title: 'what the server checks, in order',
        colLabels: ['check', 'result'],
        cells: [
          ['1. alg is the one we expect', alg === 'HS256' ? 'yes, HS256' : `no: ${alg === undefined ? 'missing' : alg}`],
          ['2. signature matches', 'needs the secret (see Lab 06)'],
          ['3. not expired', typeof exp !== 'number' ? 'no exp claim' : now >= exp ? 'expired' : `yes, ${ago(left)} left`]
        ],
        cls: { '0,1': alg === 'HS256' ? 'ok' : 'bad', '1,1': 'dim', '2,1': status === 'not expired' ? 'ok' : 'bad' }
      },
      vars: { 'clock now': now, exp: typeof exp === 'number' ? exp : 'none', 'seconds left': left === null ? 'none' : left },
      done: true,
      result: problems.length ? problems[0] : status === 'expired' ? 'expired: answer 401' : `readable, expires in ${ago(left)}`,
      resultLabel: 'This token'
    });
    return frames;
  }
});
