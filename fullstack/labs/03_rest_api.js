/* Lab 03 · A tiny REST API with node:http

What it shows: an in-memory CRUD API for books, built with only node:http. The same program
  then calls it and prints every request and response, including 201, 204, 400, 404 and 422.
Run it:  node 03_rest_api.js
Needs:   Node.js 18 or newer (free)
*/
const http = require('node:http');

// Our "database": a Map from id to book, kept in memory. It is empty when the program starts.
const books = new Map();
let nextId = 1;

// One error shape for every error, so clients can always read it the same way.
function problem(status, detail, errors) {
  const body = { status, title: http.STATUS_CODES[status], detail };
  if (errors) body.errors = errors;
  return body;
}

function send(res, status, body, extraHeaders = {}) {
  const headers = { ...extraHeaders };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  res.writeHead(status, headers);
  res.end(body === undefined ? '' : JSON.stringify(body));
}

// The body arrives in chunks; collect them, then parse the JSON.
function readJson(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; });
    req.on('end', () => {
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); } catch (err) { reject(err); }
    });
  });
}

// Business rules: a title is required and the price must be a positive number.
function validate(book) {
  const errors = [];
  if (typeof book.title !== 'string' || !book.title.trim()) errors.push({ field: 'title', message: 'is required' });
  if (typeof book.price !== 'number' || book.price <= 0) errors.push({ field: 'price', message: 'must be a positive number' });
  return errors;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const parts = url.pathname.split('/').filter(Boolean);          // "/books/2" -> ["books", "2"]
  if (parts[0] !== 'books' || parts.length > 2) return send(res, 404, problem(404, 'No such resource'));

  let body = {};
  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    try { body = await readJson(req); } catch { return send(res, 400, problem(400, 'The body is not valid JSON')); }
  }

  // The collection: /books
  if (parts.length === 1) {
    if (req.method === 'GET') {
      const max = Number(url.searchParams.get('maxPrice')) || Infinity;   // a filter as a query parameter
      return send(res, 200, [...books.values()].filter(b => b.price <= max));
    }
    if (req.method === 'POST') {
      const errors = validate(body);
      if (errors.length) return send(res, 422, problem(422, 'The book has invalid fields', errors));
      const book = { id: nextId++, title: body.title, price: body.price };
      books.set(book.id, book);
      return send(res, 201, book, { Location: `/books/${book.id}` });
    }
    return send(res, 405, problem(405, 'Use GET or POST here'), { Allow: 'GET, POST' });
  }

  // One item: /books/:id
  const id = Number(parts[1]);
  const book = books.get(id);
  if (!book) return send(res, 404, problem(404, `Book ${parts[1]} does not exist`));
  if (req.method === 'GET') return send(res, 200, book);
  if (req.method === 'PUT') {                                      // replace the whole book
    const errors = validate(body);
    if (errors.length) return send(res, 422, problem(422, 'The book has invalid fields', errors));
    const updated = { id, title: body.title, price: body.price };
    books.set(id, updated);
    return send(res, 200, updated);
  }
  if (req.method === 'PATCH') {                                    // change only the fields sent
    const updated = { ...book, ...body, id };
    const errors = validate(updated);
    if (errors.length) return send(res, 422, problem(422, 'The book has invalid fields', errors));
    books.set(id, updated);
    return send(res, 200, updated);
  }
  if (req.method === 'DELETE') {
    books.delete(id);
    return send(res, 204);                                         // success, nothing to send back
  }
  return send(res, 405, problem(405, 'Use GET, PUT, PATCH or DELETE here'), { Allow: 'GET, PUT, PATCH, DELETE' });
});

// The client side: send one request and print both halves of the conversation.
let base = '';
async function call(method, path, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.body = typeof body === 'string' ? body : JSON.stringify(body);
    options.headers['Content-Type'] = 'application/json';
  }
  console.log(`--> ${method} ${path}${body !== undefined ? '  ' + options.body : ''}`);
  const res = await fetch(base + path, options);
  const text = await res.text();
  const location = res.headers.get('location');
  console.log(`<-- ${res.status} ${http.STATUS_CODES[res.status]}${location ? '  Location: ' + location : ''}`);
  if (text) console.log(`    ${text}`);
  console.log('');
  return res.status;
}

server.listen(0, '127.0.0.1', async () => {
  base = `http://127.0.0.1:${server.address().port}`;   // port 0 = any free port
  try {
    console.log('Step 1: create two books (POST to the collection)\n');
    await call('POST', '/books', { title: 'Wings of Fire', price: 299 });
    await call('POST', '/books', { title: 'Godaan', price: 150 });

    console.log('Step 2: read them (GET is safe: it changes nothing)\n');
    await call('GET', '/books');
    await call('GET', '/books/1');
    await call('GET', '/books?maxPrice=200');

    console.log('Step 3: change them (PATCH changes some fields, PUT replaces the whole book)\n');
    await call('PATCH', '/books/1', { price: 249 });
    await call('PUT', '/books/2', { title: 'Godaan' });           // price missing -> 422

    console.log('Step 4: broken requests get clear 4xx answers\n');
    await call('POST', '/books', '{"title": "Half a JSON');       // not valid JSON -> 400
    await call('GET', '/authors');                                // no such resource -> 404

    console.log('Step 5: delete, then delete again (DELETE is idempotent)\n');
    await call('DELETE', '/books/2');
    await call('GET', '/books/2');
    const again = await call('DELETE', '/books/2');
    console.log(`The second DELETE answered ${again}, but the server state is the same as after the first one:`);
    console.log(`books left on the server: ${JSON.stringify([...books.values()])}`);
  } finally {
    server.close(() => console.log('\nServer closed. Done.'));
  }
});
