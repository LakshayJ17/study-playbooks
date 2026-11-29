TRACE.register('node-express', {
  inputs: [
    { id: 'stack', label: 'Middleware, top to bottom', type: 'textarea', rows: 6,
      value: 'logger\njson\nauth\nroutes\nnotFound\nerrors' },
    { id: 'req', label: 'Request', value: 'POST /api/books' },
    { id: 'key', label: 'API key sent? (yes/no)', value: 'yes' },
    { id: 'body', label: 'Valid JSON body? (yes/no)', value: 'yes' }
  ],
  run(inp, T) {
    const CODE = {
      logger: 'app.use(logger)',
      json: 'app.use(express.json())',
      auth: 'app.use(requireApiKey)',
      routes: 'app.get(...) / app.post(...) routes',
      notFound: 'app.use((req, res) => res.status(404)...)',
      errors: 'app.use((err, req, res, next) => ...)'
    };
    const names = T.words(inp.stack);
    T.check(names.length > 0, 'List at least one middleware, one per line.');
    T.check(names.length <= 8, 'Use 8 middleware or fewer.');
    names.forEach(n => T.check(CODE[n], `"${n}" is not one of the known middleware: ${Object.keys(CODE).join(', ')}.`));
    const reqWords = T.words(inp.req);
    T.check(reqWords.length === 2, 'The request should be a method and a path, like  POST /api/books');
    const method = reqWords[0].toUpperCase();
    const path = reqWords[1];
    T.check(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(method), 'Use GET, POST, PUT, PATCH or DELETE as the method.');
    T.check(/^\/[\w\/-]*$/.test(path), 'The path should start with / and use letters, digits, dashes or slashes, like /api/books/1');
    const yesNo = (v, what) => {
      const t = T.str(v).toLowerCase();
      T.check(t === 'yes' || t === 'no', `Type yes or no in the box "${what}".`);
      return t === 'yes';
    };
    const hasKey = yesNo(inp.key, 'API key sent?');
    const goodJson = yesNo(inp.body, 'Valid JSON body?');
    const hasBody = ['POST', 'PUT', 'PATCH'].includes(method);

    const reqMsg = { role: 'user', title: 'Client', text: `${method} ${path}\n${hasKey ? 'x-api-key: (correct key)' : '(no x-api-key header)'}${hasBody ? '\n\n' + (goodJson ? '{"title": "Godaan", "price": 150}' : '{"title": "Godaan", "pri') : ''}` };
    const cls = {};
    const frames = [];
    let body = 'not parsed yet';
    let error = null;       // set when a middleware calls next(err)
    let response = null;    // { status, text, by }
    let logged = false;
    const vars = () => ({ 'req.body': body, 'error passed to next': error ? `${error.status} ${error.msg}` : 'none', response: response ? response.status : 'not sent yet' });
    const chain = () => [{ label: 'middleware chain, top to bottom', values: names.slice(), cls: T.clone(cls) }];

    frames.push({
      note: 'Express keeps every middleware in one list, in the order your code called <b>app.use</b> (and app.get, app.post). A request walks down the list. Each middleware can change <code>req</code>, answer with <code>res</code>, or call <code>next()</code> to pass the request on.',
      arrays: chain(), msgs: [reqMsg], vars: vars()
    });

    const send = (status, text, by) => { response = { status, text, by }; };
    for (let i = 0; i < names.length && !response; i++) {
      const n = names[i];
      cls[i] = 'cur';
      let note;
      const isErrorMw = n === 'errors';
      if (error && !isErrorMw) {
        cls[i] = 'dim';
        frames.push({ note: `<b>${n}</b> is skipped. An error was passed to <code>next(err)</code>, so Express jumps over every normal middleware until it finds one with four arguments <code>(err, req, res, next)</code>.`, arrays: chain(), vars: vars() });
        continue;
      }
      if (n === 'logger') {
        logged = true;
        note = '<b>logger</b> notes the start time, asks to be told when the response finishes, and calls <code>next()</code>.';
      } else if (n === 'json') {
        if (!hasBody) note = `<b>express.json()</b>: a ${method} request has no body, so there is nothing to parse. It calls <code>next()</code>.`;
        else if (goodJson) { body = '{ title: "Godaan", price: 150 }'; note = '<b>express.json()</b> reads the body, parses the JSON and puts the object on <code>req.body</code>. Then it calls <code>next()</code>.'; }
        else { error = { status: 400, msg: 'invalid JSON' }; note = '<b>express.json()</b> cannot parse the body: it is broken JSON. It calls <code>next(err)</code> with an error whose status is 400.'; }
      } else if (n === 'auth') {
        if (hasKey) note = '<b>requireApiKey</b> checks the <code>x-api-key</code> header. It is correct, so it calls <code>next()</code>.';
        else { send(401, '{"error": "Missing or wrong API key"}', 'auth'); note = '<b>requireApiKey</b> finds no valid key. It answers <b>401</b> and does <b>not</b> call <code>next()</code>, so the chain stops here.'; }
      } else if (n === 'routes') {
        const m = path.match(/^\/api\/books(?:\/(\w+))?\/?$/);
        if (m && method === 'GET' && !m[1]) { send(200, '[{"id": 1, "title": "Wings of Fire", "price": 299}]', 'routes'); note = 'The route <code>app.get("/api/books")</code> matches. Its handler answers <b>200</b> with the list. A handler that answers does not call <code>next()</code>.'; }
        else if (m && method === 'GET') {
          if (m[1] === '1') { send(200, '{"id": 1, "title": "Wings of Fire", "price": 299}', 'routes'); note = 'The route <code>app.get("/api/books/:id")</code> matches with <code>req.params.id = "1"</code>. It finds the book and answers <b>200</b>.'; }
          else { send(404, '{"error": "Book not found"}', 'routes'); note = `The route <code>app.get("/api/books/:id")</code> matches with <code>req.params.id = "${m[1]}"</code>, but there is no such book. The handler itself answers <b>404</b>.`; }
        } else if (m && method === 'POST' && !m[1]) {
          if (body.startsWith('{')) { send(201, '{"id": 2, "title": "Godaan", "price": 150}', 'routes'); note = 'The route <code>app.post("/api/books")</code> matches. It reads <code>req.body</code>, checks the title and price, saves the book and answers <b>201 Created</b>.'; }
          else { send(422, '{"error": "title and a numeric price are required"}', 'routes'); note = 'The route <code>app.post("/api/books")</code> matches, but <code>req.body</code> is empty because <b>express.json() has not run yet</b>. The handler thinks the fields are missing and answers <b>422</b>. Move json above routes.'; }
        } else note = `No route matches <b>${method} ${path}</b>, so the router calls <code>next()</code>.`;
      } else if (n === 'notFound') {
        send(404, `{"error": "Not found: ${method} ${path}"}`, 'notFound');
        note = names.indexOf('routes') > i
          ? '<b>notFound</b> sits above the routes, so it answers <b>404</b> before any route gets a chance. Every request now gets 404. It belongs near the end.'
          : '<b>notFound</b> runs only because nothing above it answered. It replies <b>404</b>. That is why it goes after all the routes.';
      } else if (isErrorMw) {
        if (!error) { cls[i] = 'dim'; frames.push({ note: 'The <b>error handler</b> has four arguments, so Express calls it only when there is an error. There is none, so it is skipped.', arrays: chain(), vars: vars() }); continue; }
        send(error.status, `{"error": "${error.msg}"}`, 'errors');
        note = `The <b>error handler</b> <code>(err, req, res, next)</code> receives the error and answers <b>${error.status}</b> with a clean JSON message.`;
      }
      frames.push({ note, arrays: chain(), vars: vars() });
      cls[i] = response ? 'win' : 'ok';
    }

    let finalNote;
    if (!response) {
      if (error) { send(error.status, `<!DOCTYPE html> ... ${error.msg} ... (an HTML page)`, 'express'); finalNote = `The error reached the end of the list with no error handler to catch it. Express's built-in handler answers <b>${error.status}</b> with an HTML error page, not JSON. Add an error middleware at the end.`; }
      else { send(404, `Cannot ${method} ${path}  (an HTML page)`, 'express'); finalNote = `Nobody answered and nothing went wrong, so the request fell off the end of the list. Express's built-in handler answers <b>404</b> with a small HTML page saying "Cannot ${method} ${path}".`; }
    } else {
      const k = names.indexOf(response.by);
      const after = names.length - 1 - k;
      finalNote = `<b>${response.by}</b> sent the response${after === 0 ? '.' : after === 1 ? ', so the middleware below it never ran.' : `, so the ${after} middleware below it never ran.`}`;
      if (response.by === 'routes' && names.indexOf('auth') > k) finalNote += ' <b>auth</b> sits below the routes, so routes answer without any key check, with or without a key: a real security bug.';
    }
    if (logged) finalNote += ` The response has finished, so logger prints its line: <code>${method} ${path} ${response.status}</code>.`;
    else finalNote += ' logger never ran, so this request is missing from the logs.';
    const STATUS = { 200: 'OK', 201: 'Created', 400: 'Bad Request', 401: 'Unauthorized', 404: 'Not Found', 422: 'Unprocessable Content' };
    frames.push({
      note: finalNote,
      arrays: chain(),
      msgs: [Object.assign({}, reqMsg, { cls: 'dim' }), { role: 'assistant', title: 'Server', text: `${response.status} ${STATUS[response.status]}\n${response.text}`, cls: response.status < 300 ? 'ok' : '' }],
      vars: vars(),
      done: true, result: `${response.status} ${STATUS[response.status]}`, resultLabel: 'Response'
    });
    return frames;
  }
});
