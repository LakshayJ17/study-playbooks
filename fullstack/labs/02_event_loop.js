/* Lab 02 · The event loop, step by step

What it shows: runs small snippets in Node, records the order in which their lines print, and explains
  why. First all synchronous code, then every microtask (promise callbacks), then one task (a timer)
  at a time. The last part shows one thread serving several requests while they wait.
Run it:  node 02_event_loop.js
Needs:   Node.js 18 or newer (free)
*/

// Print a snippet's own source code, without the outer "log => {" and "}" lines.
function showCode(fn) {
  const lines = fn.toString().split('\n').slice(1, -1);
  const indent = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
  lines.forEach(l => console.log('    | ' + l.slice(indent)));
}

// Run one snippet. It writes with log() instead of console.log, so we can number the lines.
async function runSnippet(title, code, expected, why) {
  console.log(`\n=== ${title}`);
  showCode(code);
  const order = [];
  await code(text => order.push(text));            // run it (and wait, if it is async)
  await new Promise(done => setTimeout(done, 100)); // give its timers time to finish
  console.log('  What printed:');
  order.forEach((text, i) => console.log(`    ${i + 1}. ${text}`));
  const same = order.join(' | ') === expected.join(' | ');
  console.log(`  Matches the rule: ${same ? 'yes' : 'NO, expected ' + expected.join(', ')}`);
  why.forEach(line => console.log('  - ' + line));
}

async function main() {
  console.log('The rule we will test:');
  console.log('  1. Run all the synchronous code, top to bottom, until the call stack is empty.');
  console.log('  2. Run every microtask (promise callbacks, queueMicrotask, code after await).');
  console.log('  3. Take ONE task (a timer callback), run it, then go back to step 2.');

  await runSnippet('1. The classic: sync lines, setTimeout 0, then, queueMicrotask',
    log => {
      log('A: sync');
      setTimeout(() => log('B: setTimeout 0'), 0);
      Promise.resolve().then(() => log('C: then'));
      queueMicrotask(() => log('D: queueMicrotask'));
      log('E: sync');
    },
    ['A: sync', 'E: sync', 'C: then', 'D: queueMicrotask', 'B: setTimeout 0'],
    ['A and E are ordinary lines, so they run first, top to bottom.',
      'C and D are microtasks. They run as soon as the script is done, in the order they were queued.',
      'B is a task. Even with 0 ms it waits until the microtask queue is empty.']);

  await runSnippet('2. A microtask queued inside a timer',
    log => {
      setTimeout(() => {
        log('timer 1');
        Promise.resolve().then(() => log('then, queued inside timer 1'));
      }, 0);
      setTimeout(() => log('timer 2'), 0);
    },
    ['timer 1', 'then, queued inside timer 1', 'timer 2'],
    ['After each task the loop empties the microtask queue again (step 2) before the next task.']);

  await runSnippet('3. async and await',
    log => {
      async function loadUser() {
        log('loadUser starts');
        await null;                // pause: the rest of the function becomes a microtask
        log('loadUser continues');
      }
      log('before');
      loadUser();
      log('after');
    },
    ['before', 'loadUser starts', 'after', 'loadUser continues'],
    ['An async function runs like a normal one until its first await.',
      'await pauses only that function, not the thread, so "after" prints before "continues".']);

  await runSnippet('4. A chain of then against a timer',
    log => {
      setTimeout(() => log('timeout'), 0);
      Promise.resolve()
        .then(() => log('then 1'))
        .then(() => log('then 2'))
        .then(() => log('then 3'));
      log('sync');
    },
    ['sync', 'then 1', 'then 2', 'then 3', 'timeout'],
    ['Each then queues the next one as a new microtask.',
      'Step 2 keeps going until the queue is truly empty, so the whole chain beats the timer.']);

  await runSnippet('5. Blocking the only thread',
    log => {
      const start = Date.now();
      setTimeout(() => {
        const waited = Date.now() - start;
        log(`the 0 ms timer ran after ${waited >= 200 ? 'at least 200 ms' : 'less than 200 ms'}`);
      }, 0);
      while (Date.now() - start < 200) { /* 200 ms of busy work */ }
      log('busy loop finished');
    },
    ['busy loop finished', 'the 0 ms timer ran after at least 200 ms'],
    ['The timer was ready almost at once, but the busy loop held the call stack.',
      'During a long calculation nothing else runs. A browser page freezes; a Node server keeps every other user waiting.']);

  // A first look: a Node server waits for its database without blocking.
  const fakeDatabase = ms => new Promise(done => setTimeout(done, ms));
  let totalMs = 0;
  await runSnippet('6. A first look: one thread, three requests waiting together',
    async log => {
      const start = Date.now();
      async function handle(id) {
        log(`request ${id} arrives`);
        await fakeDatabase(50);    // 50 ms waiting for the database
        log(`request ${id} answered`);
      }
      await Promise.all([handle(1), handle(2), handle(3)]);
      totalMs = Date.now() - start;
    },
    ['request 1 arrives', 'request 2 arrives', 'request 3 arrives',
      'request 1 answered', 'request 2 answered', 'request 3 answered'],
    ['While request 1 waits for the database, the thread is free to accept requests 2 and 3.',
      'The three waits overlap instead of adding up.']);
  console.log(`  Three 50 ms waits took less than 3 x 50 = 150 ms in total: ${totalMs < 150 ? 'yes' : 'no'}`);

  console.log('\nSummary: synchronous code, then all microtasks, then one task, and repeat.');
  console.log('Try it: change the snippets, predict the order first, then run the lab again.');
}

main();
