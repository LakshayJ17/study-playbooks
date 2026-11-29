TRACE.register('how-the-web-works', {
  inputs: [
    { id: 'url', label: 'Web address', value: 'https://shop.example.com/products/42' },
    { id: 'cached', label: 'DNS answer cached? yes or no', value: 'no' },
    { id: 'rtt', label: 'Round trip, in ms', value: '40' },
    { id: 'db', label: 'Database time, in ms', value: '15' }
  ],
  run(inp, T) {
    const url = T.str(inp.url);
    T.check(url !== '', 'Type a web address, like https://shop.example.com/products/42');
    const m = url.match(/^(https?):\/\/([a-z0-9.-]+)(?::(\d{1,5}))?(\/[^?#\s]*)?(\?[^#\s]*)?(#\S*)?$/i);
    T.check(m, 'That does not look like a web address. Start with http:// or https://, for example https://shop.example.com/products/42');
    const scheme = m[1].toLowerCase();
    const host = m[2].toLowerCase();
    const secure = scheme === 'https';
    const port = m[3] ? Number(m[3]) : (secure ? 443 : 80);
    const path = m[4] || '/';
    const query = m[5] || '';
    const cachedText = T.str(inp.cached).toLowerCase();
    T.check(['yes', 'no', 'y', 'n'].includes(cachedText), 'For the DNS cache box, type yes or no.');
    const cached = cachedText[0] === 'y';
    const rtt = T.int(inp.rtt, 'The round trip');
    T.check(rtt >= 1 && rtt <= 2000, 'Give a round trip from 1 to 2000 ms. Inside one city it is often under 20 ms; across the world it can be 200 ms or more.');
    const db = T.int(inp.db, 'The database time');
    T.check(db >= 0 && db <= 5000, 'Give a database time from 0 to 5000 ms.');

    const ip = '203.0.113.10';
    const DNS_MS = 20, SERVER_MS = 5;
    const half = T.r(rtt / 2, 1);
    const idMatch = path.match(/\/(\d+)\/?$/);
    const sql = idMatch ? `SELECT name, price FROM products WHERE id = ${idMatch[1]};` : `SELECT title, body FROM pages WHERE path = '${path}';`;
    const row = idMatch ? '1 row: name = Steel water bottle, price = 349' : '1 row: title and body of the page';

    const rows = [];
    let total = 0;
    const frames = [];
    const table = cur => ({
      title: 'time so far',
      colLabels: ['step', 'ms', 'total ms'],
      cells: rows.map(r => [r[0], r[1], r[2]]),
      cls: cur ? { [(rows.length - 1) + ',0']: 'cur', [(rows.length - 1) + ',1']: 'cur', [(rows.length - 1) + ',2']: 'cur' } : {}
    });
    const add = (step, ms) => { total = T.r(total + ms, 1); rows.push([step, ms, total]); };

    add('read the URL', 0);
    frames.push({
      note: `The browser splits the address into parts. <b>${scheme}</b> means ${secure ? 'an encrypted connection' : 'a plain, unencrypted connection'} on port <b>${port}</b>. The server is called <b>${host}</b>, and we want the page at <b>${path}</b>${query ? ` with the extra details <b>${query}</b>` : ''}.`,
      msgs: [{ role: 'user', title: 'Browser', text: `You asked for ${url}`, cls: 'cur' }],
      vars: { scheme, host, port, path },
      table: table(true)
    });

    if (cached) {
      add('DNS: found in cache', 0);
      frames.push({
        note: `Computers find each other by number, not by name. The browser already looked up <b>${host}</b> a little while ago and kept the answer, so this step costs 0 ms.`,
        msgs: [{ role: 'user', title: 'Browser', text: `Do I already know ${host}? Yes: ${ip} (saved earlier).`, cls: 'ok' }],
        vars: { host, 'IP address': ip },
        table: table(true)
      });
    } else {
      add('DNS lookup', DNS_MS);
      frames.push({
        note: `Computers find each other by number, not by name. The browser asks a <b>DNS resolver</b> (usually run by your internet provider, close to you) for the number of <b>${host}</b>. In this example that takes ${DNS_MS} ms.`,
        msgs: [
          { role: 'user', title: 'Browser', text: `Where is ${host}?` },
          { role: 'system', title: 'DNS resolver', text: `${host} is at ${ip}. You may keep this answer for 300 seconds.`, cls: 'cur' }
        ],
        vars: { host, 'IP address': ip, 'cache it for': '300 s' },
        table: table(true)
      });
    }

    add('TCP handshake', rtt);
    frames.push({
      note: `Now the browser opens a <b>TCP connection</b> to ${ip} on port ${port}. Three short messages make sure both sides can hear each other. One trip there and back: <b>${rtt} ms</b>.`,
      msgs: [
        { role: 'user', title: 'Browser', text: 'SYN: can we talk?' },
        { role: 'assistant', title: 'Server', text: 'SYN-ACK: yes, I can hear you.' },
        { role: 'user', title: 'Browser', text: 'ACK: good, I can hear you too.', cls: 'cur' }
      ],
      vars: { 'IP address': ip, port, 'round trip': `${rtt} ms` },
      table: table(true)
    });

    if (secure) {
      add('TLS handshake', rtt);
      frames.push({
        note: `Because the address starts with https, the two sides agree on secret keys with <b>TLS</b>. The server shows a <b>certificate</b> that proves it really is ${host}. With TLS 1.3 this costs one more round trip: <b>${rtt} ms</b>. From now on, nobody in between can read or change the messages.`,
        msgs: [
          { role: 'user', title: 'Browser', text: 'Hello. Here are the encryption methods I support, and my half of a key.' },
          { role: 'assistant', title: 'Server', text: `Hello. Here is my certificate for ${host} and my half of the key.` },
          { role: 'user', title: 'Browser', text: 'The certificate is valid and signed by an authority I trust. Keys agreed.', cls: 'ok' }
        ],
        vars: { encrypted: true, 'round trip': `${rtt} ms` },
        table: table(true)
      });
    } else {
      add('no TLS (http)', 0);
      frames.push({
        note: 'The address starts with http, not https, so there is no TLS step. It saves one round trip, but anyone on the same Wi-Fi or network path can read and change the messages. Real sites use https.',
        msgs: [{ role: 'user', title: 'Browser', text: 'No encryption: messages travel as plain text.', cls: 'bad' }],
        vars: { encrypted: false },
        table: table(true)
      });
    }

    add('request trip', half);
    const reqText = `GET ${path}${query} HTTP/1.1\nHost: ${host}\nAccept: text/html\nAccept-Language: en-IN,en;q=0.9\nCookie: session=7f3a9c`;
    frames.push({
      note: `The browser sends the <b>HTTP request</b>: a few lines of text. The first line says what we want (<b>GET</b> means "please give me"), then come <b>headers</b>, one per line. A one-way trip is half the round trip: <b>${half} ms</b>.`,
      msgs: [{ role: 'user', title: 'Browser → Server', text: reqText, cls: 'cur' }],
      vars: { method: 'GET', path: path + query },
      table: table(true)
    });

    add('database query', db);
    frames.push({
      note: `The server's code reads the path and needs data it does not keep in memory, so it asks the <b>database</b>. The database finds the row in <b>${db} ms</b>.`,
      msgs: [
        { role: 'assistant', title: 'Server → Database', text: sql },
        { role: 'tool', title: 'Database → Server', text: row, cls: 'cur' }
      ],
      vars: { 'database time': `${db} ms` },
      table: table(true)
    });

    add('server code', SERVER_MS);
    const resText = 'HTTP/1.1 200 OK\nContent-Type: text/html; charset=utf-8\nCache-Control: max-age=60\nContent-Length: 1532\n\n<!doctype html><html>... Steel water bottle ... Rs 349 ...</html>';
    frames.push({
      note: `The server fills an HTML template with the row and wraps it in an <b>HTTP response</b>: a <b>status line</b> (200 OK means success), headers, an empty line, then the body. In this example the server code takes ${SERVER_MS} ms.`,
      msgs: [{ role: 'assistant', title: 'Server → Browser', text: resText, cls: 'cur' }],
      vars: { status: '200 OK', 'Content-Type': 'text/html' },
      table: table(true)
    });

    add('response trip', half);
    const ttfb = total;
    frames.push({
      note: `The response travels back: another <b>${half} ms</b>. The first bytes of the page reach the browser after <b>${ttfb} ms</b>. This number is called <b>time to first byte</b> (TTFB).`,
      msgs: [{ role: 'user', title: 'Browser', text: 'Got 200 OK and the HTML. Time to build the page.', cls: 'ok' }],
      vars: { 'time to first byte': `${ttfb} ms` },
      table: table(true)
    });

    frames.push({
      note: 'The browser reads the HTML from top to bottom and builds the page. It finds a stylesheet and a photo, and asks for them too. These extra requests reuse the open connection, so there is no new DNS, TCP or TLS step: each costs about one round trip plus server time.',
      msgs: [
        { role: 'user', title: 'Browser', text: 'GET /css/site.css   and   GET /img/bottle.jpg  (same connection)' },
        { role: 'assistant', title: 'Server', text: '200 OK (stylesheet)   and   200 OK (image)', cls: 'cur' }
      ],
      vars: { 'time to first byte': `${ttfb} ms` },
      table: table(false)
    });

    const net = T.r((cached ? 0 : DNS_MS) + rtt + (secure ? rtt : 0) + half + half, 1);
    const items = rows.filter(r => r[1] > 0).map(r => ({ k: r[0], v: r[1], show: `${r[1]} ms`, cls: /database|server code/.test(r[0]) ? 'ok' : '' }));
    frames.push({
      note: `Where did the ${ttfb} ms go? <b>${net} ms</b> was spent waiting on the network (DNS, handshakes and travel) and only <b>${T.r(db + SERVER_MS, 1)} ms</b> on actual work (database and server code). Shorter distances, cached DNS answers and reused connections save the most time.`,
      bars: { label: 'time spent in each step (ms); green is real work', items },
      vars: { network: `${net} ms`, work: `${T.r(db + SERVER_MS, 1)} ms` },
      done: true, result: `${ttfb} ms to the first byte`, resultLabel: 'Journey'
    });
    return frames;
  }
});
