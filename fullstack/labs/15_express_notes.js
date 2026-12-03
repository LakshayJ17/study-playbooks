/* Lab 15 · A notes API with Express

What it shows: the same notes API as Lab 14 (list, create with validation, get one, delete),
  built with Express. It has a router, a validator, one central error handler and a logger. The same
  program starts the server, calls it with fetch, prints each response and stops.
Run it:  npm install   (once, in this labs folder), then: node 15_express_notes.js
Needs:   Node.js 18 or newer and the free express package (npm install reads package.json)
Stuck? Lesson: https://study-playbooks.vercel.app/fullstack/#lesson-express-api
*/
let express;
try {
  express = require('express');
} catch {
  console.log('This lab needs Express. In the labs folder, run once:  npm install');
  process.exit(1);
}

// In a real project each block below is its own file: errors.js, middleware/, routes/, app.js.

// ---------- errors.js: an error that carries its HTTP status ----------
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// ---------- the store: a Map in memory (a real app would use a database) ----------
const notes = new Map();
let nextId = 1;

// ---------- middleware/validate.js: a small hand-written validator ----------
function validateNote(body) {
  const problems = [];
  if (typeof body?.title !== 'string' || body.title.trim() === '') {
    problems.push('title is required');
  } else if (body.title.length > 60) {
    problems.push('title must be at most 60 characters');
  }
  if (body?.body !== undefined && typeof body.body !== 'string') {
    problems.push('body must be text');
  }
  return problems;
}

function readId(req) {
  const noteId = Number(req.params.id);
  if (!Number.isInteger(noteId)) throw new HttpError(422, 'id must be a whole number');
  return noteId;
}

// ---------- routes/notes.js: the routes, on a Router ----------
const notesRouter = express.Router();

notesRouter.get('/', (req, res) => {
  const limit = Number(req.query.limit) || 10;
  res.json([...notes.values()].slice(0, limit));
});

notesRouter.post('/', (req, res) => {
  const problems = validateNote(req.body);
  if (problems.length > 0) throw new HttpError(422, problems.join('; '));
  const note = { id: nextId++, title: req.body.title.trim(), body: req.body.body ?? '' };
  notes.set(note.id, note);
  res.status(201).json(note);
});

notesRouter.get('/:id', async (req, res) => {
  const noteId = readId(req);
  const note = await Promise.resolve(notes.get(noteId));   // pretend this is a slow database call
  if (!note) throw new HttpError(404, `Note ${noteId} not found`);
  res.json(note);
});

notesRouter.delete('/:id', (req, res) => {
  const noteId = readId(req);
  if (!notes.delete(noteId)) throw new HttpError(404, `Note ${noteId} not found`);
  res.sendStatus(204);
});

// ---------- app.js: put the pieces together, in order ----------
const app = express();
const log = [];

app.use((req, res, next) => {
  res.on('finish', () => log.push(`${req.method} ${req.originalUrl} ${res.statusCode}`));
  next();
});
app.use(express.json());
app.use('/notes', notesRouter);

app.use((req, res) => {
  res.status(404).json({ error: `No route for ${req.method} ${req.originalUrl}` });
});

// The one place that turns every error into a JSON answer (four parameters)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  let message = err.message;
  if (err.type === 'entity.parse.failed') message = 'Body is not valid JSON';   // from express.json()
  if (status >= 500) message = 'Something went wrong';                           // never show internals
  res.status(status).json({ error: message });
});

// ---------- Call the API from this same program ----------
async function call(method, path, body) {
  const response = await fetch(baseUrl + path, {
    method,
    headers: body === undefined ? {} : { 'content-type': 'application/json' },
    body: body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)),
  });
  const text = await response.text();
  console.log(`${method} ${path}${body === undefined ? '' : '  ' + (typeof body === 'string' ? body : JSON.stringify(body))}`);
  console.log(`   -> ${response.status} ${text || '(no body)'}`);
}

let baseUrl;
const server = app.listen(0, async () => {
  baseUrl = `http://localhost:${server.address().port}`;
  try {
    console.log('Step 1: create two notes');
    await call('POST', '/notes', { title: 'Buy milk', body: '2 packets from the kirana shop' });
    await call('POST', '/notes', { title: 'Pay hostel fees', body: 'Rs 12,500 by Friday' });

    console.log('\nStep 2: read them back');
    await call('GET', '/notes');
    await call('GET', '/notes?limit=1');
    await call('GET', '/notes/2');

    console.log('\nStep 3: bad input is stopped by our validator (422)');
    await call('POST', '/notes', { body: 'no title' });
    await call('POST', '/notes', { title: '' });
    await call('GET', '/notes/abc');
    await call('POST', '/notes', '{"title": broken json');

    console.log('\nStep 4: delete, then look again');
    await call('DELETE', '/notes/1');
    await call('GET', '/notes/1');
    await call('GET', '/nothing-here');

    console.log('\nThe logger middleware saw every request:');
    log.forEach(line => console.log('   ' + line));
    console.log(`\nDone: ${notes.size} note left, titled '${[...notes.values()][0].title}'.`);
  } finally {
    server.close();
  }
});
