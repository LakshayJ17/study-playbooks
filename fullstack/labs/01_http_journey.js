/* Lab 01 · One HTTP request, start to finish

What it shows: a tiny web server and a client in one program. You see the exact text of an
  HTTP request and its response, then a 404 and a 304 that reuses a cached copy.
Run it:  node 01_http_journey.js
Needs:   Node.js 18 or newer (free)
*/
const http = require('node:http');
const net = require('node:net');
const crypto = require('node:crypto');

// Our "database": one table of products, kept in memory.
const products = { 42: { id: 42, name: 'Steel water bottle', price: 349 } };

function findProduct(id) {
  console.log(`  [database] SELECT * FROM products WHERE id = ${id}`);
  const row = products[id];
  console.log(`  [database] ${row ? '1 row' : '0 rows'}`);
  return row;
}

function productPage(p) {
  return `<!doctype html><title>${p.name}</title><h1>${p.name}</h1><p>Price: Rs ${p.price}</p>\n`;
}

// The server: runs this function once for every request that arrives.
const server = http.createServer((req, res) => {
  console.log(`  [server] request line: ${req.method} ${req.url} HTTP/${req.httpVersion}`);
  for (let i = 0; i < req.rawHeaders.length; i += 2) {
    console.log(`  [server] header       ${req.rawHeaders[i]}: ${req.rawHeaders[i + 1]}`);
  }
  res.sendDate = false;   // real servers also send a Date header; we skip it so every run prints the same

  const match = req.url.match(/^\/products\/(\d+)/);
  const product = match ? findProduct(match[1]) : null;
  if (!product) {
    const body = 'Sorry, that page does not exist.\n';
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Content-Length': Buffer.byteLength(body) });
    res.end(body);
    return;
  }

  const body = productPage(product);
  // An ETag is a short fingerprint of the body. Same body, same fingerprint.
  const etag = '"' + crypto.createHash('sha256').update(body).digest('hex').slice(0, 12) + '"';
  if (req.headers['if-none-match'] === etag) {
    res.writeHead(304, { ETag: etag, 'Cache-Control': 'max-age=60' });   // "your copy is still good"
    res.end();
    return;
  }
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'max-age=60',
    ETag: etag
  });
  res.end(body);
});

// Send request text by hand over a plain TCP connection, and collect every byte that comes back.
function rawRequest(port, text) {
  return new Promise((resolve, reject) => {
    const socket = net.connect(port, '127.0.0.1', () => socket.write(text));
    let data = '';
    socket.setEncoding('utf8');
    socket.on('data', chunk => { data += chunk; });
    socket.on('end', () => resolve(data));
    socket.on('error', reject);
  });
}

// The usual way: let Node's http client write the request for us.
function get(port, path, headers = {}) {
  return new Promise((resolve, reject) => {
    const options = { host: '127.0.0.1', port, path, headers: { Connection: 'close', ...headers } };
    const req = http.get(options, res => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', chunk => { body += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, message: res.statusMessage, headers: res.headers, body }));
    });
    req.on('error', reject);
  });
}

function show(prefix, text) {
  for (const line of text.split('\r\n')) console.log(prefix + line);
}

server.listen(0, '127.0.0.1', async () => {
  const port = server.address().port;   // 0 above means "any free port"
  console.log(`Step 1. A server is listening on http://127.0.0.1:${port}`);
  console.log('        (A browser would first ask DNS for the address. 127.0.0.1 means "this computer", so no lookup is needed.)\n');

  console.log('Step 2. The client opens a TCP connection and sends this text. Each line ends with \\r\\n,');
  console.log('        and one empty line means "the headers are finished".');
  const request = [
    'GET /products/42?colour=blue HTTP/1.1',
    `Host: 127.0.0.1:${port}`,
    'User-Agent: lab-01',
    'Accept: text/html',
    'Connection: close',
    '',
    ''
  ].join('\r\n');
  show('  > ', request.trimEnd());
  console.log('');
  console.log('Step 3. The server reads that text, asks the database, and builds a page:');
  const raw = await rawRequest(port, request);
  console.log('');
  console.log('Step 4. The exact text that came back. Status line, headers, empty line, body:');
  show('  < ', raw.trimEnd());
  const [head] = raw.split('\r\n\r\n');
  const statusLine = head.split('\r\n')[0];
  const etag = (head.match(/^ETag: (.+)$/im) || [])[1];
  console.log(`\n        status line: "${statusLine}"  ->  code ${statusLine.split(' ')[1]}`);
  console.log(`        fingerprint: ETag ${etag}\n`);

  console.log('Step 5. Ask for a page that does not exist:');
  const missing = await get(port, '/products/999');
  console.log(`  < HTTP/1.1 ${missing.status} ${missing.message}`);
  console.log(`  < body: ${missing.body.trim()}\n`);

  console.log('Step 6. Ask for product 42 again, but say "I already have the copy with this ETag":');
  const again = await get(port, '/products/42', { 'If-None-Match': etag });
  console.log(`  < HTTP/1.1 ${again.status} ${again.message}`);
  console.log(`  < body length: ${again.body.length} bytes (the browser reuses the copy it already has)\n`);

  server.close(() => console.log('Server closed. Done.'));
});
