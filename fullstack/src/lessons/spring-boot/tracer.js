TRACE.register('spring-boot', {
  inputs: [
    { id: 'req', label: 'Request: method and path', value: 'GET /api/products/3' },
    { id: 'body', label: 'JSON body (used only for POST)', value: '{"name": "Desk Lamp", "price": 899}' }
  ],
  run(inp, T) {
    const line = T.str(inp.req);
    T.check(line !== '', 'Type a request such as GET /api/products/3.');
    const m = line.match(/^([A-Za-z]+)\s+(\/\S*)$/);
    T.check(m, 'Write the method, a space, then a path that starts with /, for example GET /api/products/3.');
    const method = m[1].toUpperCase();
    const path = m[2].replace(/\/+$/, '') || '/';

    // The products table of the sample shop
    const rows = [
      [1, 'Java Basics (book)', 450], [2, 'SQL Made Simple (book)', 399], [3, 'Wireless Mouse', 699],
      [4, 'USB-C Charger', 1299], [5, 'Headphones', 1999], [6, 'Notebook (pack of 5)', 250],
      [7, 'Gel Pens (pack of 10)', 120], [8, 'Cotton T-shirt', 549], [9, 'Hoodie', 1199], [10, 'Graph Paper', 80]
    ];
    const table = (hl, cls) => {
      const c = {};
      if (hl != null) [0, 1, 2].forEach(j => { c[hl + ',' + j] = cls || 'cur'; });
      return { title: 'products table', colLabels: ['id', 'name', 'price'], cells: rows.map(r => r.slice()), cls: c };
    };
    const json = r => `{"id":${r[0]},"name":"${r[1]}","price":${r[2]}}`;
    const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const frames = [];
    const log = [];
    const step = (note, role, title, text, extra) => {
      log.push({ role, title, text });
      const msgs = log.map((x, i) => ({ role: x.role, title: x.title, text: x.text, cls: i === log.length - 1 ? 'cur' : '' }));
      frames.push(Object.assign({ note, msgs, msgsLabel: 'the request, layer by layer' }, extra || {}));
    };
    const finish = (status, extraNote) => {
      const f = frames[frames.length - 1];
      f.done = true;
      f.result = status;
      f.resultLabel = 'Status';
      if (extraNote) f.note += ' ' + extraNote;
      return frames;
    };

    step(`The browser sends <b>${method} ${path}</b> to the embedded web server on port 8080.`, 'user', 'Browser', `${method} ${path}`);

    const one = path.match(/^\/api\/products\/(\d+)$/);
    const isList = path === '/api/products';
    if (!one && !isList) {
      step('The <b>DispatcherServlet</b> compares the path with every controller mapping. Nothing matches, so Spring answers <b>404 Not Found</b> without calling any of your code.',
        'system', 'DispatcherServlet', `no mapping for ${path}`);
      step('The browser gets the error. Try <code>GET /api/products/3</code> instead.', 'user', 'Browser', '404 Not Found');
      return finish('404 Not Found');
    }
    if ((one && method !== 'GET') || (isList && method !== 'GET' && method !== 'POST')) {
      step(`The path matches ProductController, but no method there handles <b>${method}</b>. Spring answers <b>405 Method Not Allowed</b>; your code never runs.`,
        'system', 'DispatcherServlet', `${method} is not mapped for ${path}`);
      step('The browser gets the error. This controller only has GET and POST mappings.', 'user', 'Browser', '405 Method Not Allowed');
      return finish('405 Method Not Allowed');
    }

    if (one) {
      const id = Number(one[1]);
      step(`The <b>DispatcherServlet</b> finds <code>@GetMapping("/{id}")</code> in ProductController. <code>@PathVariable</code> turns the text "${one[1]}" into the number ${id}.`,
        'system', 'DispatcherServlet', `calls ProductController.one(id = ${id})`, { vars: { handler: 'ProductController.one', id } });
      step('The controller does no work itself. It passes the id to the service.', 'assistant', 'Controller', `service.findById(${id})`, { vars: { id } });
      step('The service holds the rules. To find a product it asks the repository.', 'assistant', 'Service', `repo.findById(${id})`, { vars: { id } });
      const idx = rows.findIndex(r => r[0] === id);
      step(`Spring Data JPA turns <code>findById</code> into SQL and runs it. ${idx >= 0 ? 'One row matches.' : 'No row has this id, so the repository returns an empty Optional.'}`,
        'tool', 'Repository → Database', `SELECT id, name, price FROM products WHERE id = ${id}`, { table: table(idx >= 0 ? idx : null, 'ok') });
      if (idx < 0) {
        step(`The service turns "nothing found" into a clear error: it throws <b>ProductNotFoundException</b>("Product ${id} not found"). The exception flies up past the controller.`,
          'assistant', 'Service', `throw ProductNotFoundException(${id})`);
        step('The <code>@RestControllerAdvice</code> class catches it in its <code>@ExceptionHandler</code> and builds a 404 answer.',
          'system', 'ApiErrors (advice)', `{"status":404,"message":"Product ${id} not found"}`);
        step('The browser gets a clear 404 with a JSON message, not a confusing 500.', 'user', 'Browser', `404 {"status":404,"message":"Product ${id} not found"}`);
        return finish('404 Not Found');
      }
      const r = rows[idx];
      step(`The row becomes a Product object: Product(${r[0]}, "${r[1]}", ${r[2]}). The service returns it to the controller.`, 'assistant', 'Service', `return Product(${r[0]}, "${r[1]}", ${r[2]})`);
      step('The controller returns the object. Because it is a <code>@RestController</code>, Spring writes it as JSON (with the Jackson library).', 'assistant', 'Controller', json(r));
      step('The browser receives status 200 and the JSON body.', 'user', 'Browser', `200 ${json(r)}`);
      return finish('200 OK');
    }

    if (method === 'GET') {
      step('The <b>DispatcherServlet</b> finds <code>@GetMapping</code> (no extra path) in ProductController.', 'system', 'DispatcherServlet', 'calls ProductController.all()', { vars: { handler: 'ProductController.all' } });
      step('The controller asks the service for every product.', 'assistant', 'Controller', 'service.findAll()');
      step('The service asks the repository.', 'assistant', 'Service', 'repo.findAll()');
      step(`The repository reads the whole table: ${rows.length} rows. (A real API would add paging, for example <code>?page=0&amp;size=20</code>.)`,
        'tool', 'Repository → Database', 'SELECT id, name, price FROM products', { table: table(null) });
      step(`Spring writes the list as a JSON array of ${rows.length} objects.`, 'user', 'Browser', `200 [${json(rows[0])}, ... ${rows.length} items]`);
      return finish('200 OK');
    }

    // POST /api/products
    step('The <b>DispatcherServlet</b> finds <code>@PostMapping</code> in ProductController. Before calling it, Spring must read the body.',
      'system', 'DispatcherServlet', 'calls ProductController.create(body)', { vars: { handler: 'ProductController.create' } });
    let body;
    try { body = JSON.parse(String(inp.body == null ? '' : inp.body)); } catch (e) { body = undefined; }
    if (!body || typeof body !== 'object' || Array.isArray(body) || (body.price !== undefined && typeof body.price !== 'number')) {
      step('<code>@RequestBody</code> cannot turn this text into a NewProduct (it is not a JSON object with a text name and a number price). Spring answers <b>400 Bad Request</b>; your method never runs.',
        'system', '@RequestBody', 'JSON parse error');
      step('Try the body <code>{"name": "Desk Lamp", "price": 899}</code>.', 'user', 'Browser', '400 Bad Request');
      return finish('400 Bad Request');
    }
    const name = typeof body.name === 'string' ? body.name : null;
    const price = body.price === undefined ? 0 : body.price;
    step(`<code>@RequestBody</code> turns the JSON into a record: NewProduct(name = ${name === null ? 'null' : '"' + esc(name) + '"'}, price = ${price}).`,
      'system', '@RequestBody', `NewProduct(${name === null ? 'null' : '"' + name + '"'}, ${price})`, { vars: { name: name === null ? 'null' : name, price } });
    const errors = [];
    if (name === null || name.trim() === '') errors.push('name must not be blank');
    else if (name.length > 80) errors.push('name size must be between 0 and 80');
    if (!(price > 0)) errors.push('price must be greater than 0');
    const checks = [
      ['@NotBlank name', name !== null && name.trim() !== '' ? 'pass' : 'fail'],
      ['@Size(max = 80) name', name === null || name.length <= 80 ? 'pass' : 'fail'],
      ['@Positive price', price > 0 ? 'pass' : 'fail']
    ];
    step(`<code>@Valid</code> checks the annotations on NewProduct: ${errors.length ? '<b>' + errors.length + ' rule(s) broken</b>.' : 'all rules pass.'}`,
      'system', '@Valid', errors.length ? errors.join(', ') : 'all rules pass', {
        table: { title: 'validation', colLabels: ['rule', 'result'], cells: checks, cls: Object.fromEntries(checks.map((c, i) => [i + ',1', c[1] === 'pass' ? 'ok' : 'bad'])) }
      });
    if (errors.length) {
      step('Spring throws <b>MethodArgumentNotValidException</b>. The controller method is never called. The advice\'s handler turns it into a 400 answer that lists every problem.',
        'system', 'ApiErrors (advice)', `{"status":400,"message":"${errors.join(', ')}"}`);
      step('The browser gets 400 with the reasons, so the user can fix the form.', 'user', 'Browser', `400 {"status":400,"message":"${errors.join(', ')}"}`);
      return finish('400 Bad Request');
    }
    step('Input is valid, so the controller method finally runs and calls the service.', 'assistant', 'Controller', 'service.create(body)');
    step('The service builds a new Product (no id yet) and asks the repository to save it.', 'assistant', 'Service', `repo.save(new Product("${name}", ${price}))`);
    const newId = rows.length + 1;
    rows.push([newId, name, price]);
    step(`The repository runs an INSERT. The database gives the new row the next id, ${newId}.`, 'tool', 'Repository → Database',
      `INSERT INTO products (name, price) VALUES ('${name}', ${price})`, { table: table(rows.length - 1, 'ok') });
    const saved = rows[rows.length - 1];
    step('Because of <code>@ResponseStatus(HttpStatus.CREATED)</code> the answer is 201, with the saved product as JSON.', 'user', 'Browser', `201 ${json(saved)}`);
    return finish('201 Created');
  }
});
