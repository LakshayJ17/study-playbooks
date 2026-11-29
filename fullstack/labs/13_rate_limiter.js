/* Lab 13 · Rate limiters: token bucket and sliding window

What it shows: a token bucket, a sliding-window log and a fixed-window counter judge
               the same request times and print which requests pass; then a burst at a
               window boundary, a race between two servers, and the sliding-window counter.
Run it:  node 13_rate_limiter.js
Needs:   Node.js 18 or newer (free)
*/
'use strict';

// Times are whole milliseconds and tokens are counted in thousandths ("milli-tokens"),
// so no floating-point rounding can creep in.

class TokenBucket {
  constructor(capacity, tokensPerSecond) {
    this.capacity = capacity * 1000;          // in milli-tokens
    this.rate = tokensPerSecond;              // 1 token per second = 1 milli-token per ms
    this.milli = this.capacity;               // the bucket starts full
    this.lastMs = null;
  }
  allow(nowMs) {
    if (this.lastMs !== null) {
      const refill = (nowMs - this.lastMs) * this.rate;
      this.milli = Math.min(this.capacity, this.milli + refill);
    }
    this.lastMs = nowMs;
    if (this.milli >= 1000) { this.milli -= 1000; return true; }
    return false;
  }
  left() { return (this.milli / 1000).toFixed(2) + ' tokens left'; }
}

class SlidingWindowLog {
  constructor(limit, windowMs) { this.limit = limit; this.windowMs = windowMs; this.log = []; }
  allow(nowMs) {
    // forget requests that are a full window old or older
    while (this.log.length && this.log[0] <= nowMs - this.windowMs) this.log.shift();
    if (this.log.length < this.limit) { this.log.push(nowMs); return true; }
    return false;
  }
  left() { return this.log.length + ' in window'; }
}

class FixedWindow {
  constructor(limit, windowMs) { this.limit = limit; this.windowMs = windowMs; this.window = -1; this.count = 0; }
  allow(nowMs) {
    const w = Math.floor(nowMs / this.windowMs);        // which window are we in?
    if (w !== this.window) { this.window = w; this.count = 0; }
    if (this.count < this.limit) { this.count++; return true; }
    return false;
  }
  left() { return this.count + ' in window ' + this.window; }
}

// Policy for all three: "about 1 request per second, bursts of up to 3".
function makeLimiters() {
  return [
    { name: 'Token bucket', short: 'bucket (3, 1/s)', lim: new TokenBucket(3, 1) },
    { name: 'Sliding window log', short: 'sliding (3 per 3 s)', lim: new SlidingWindowLog(3, 3000) },
    { name: 'Fixed window', short: 'fixed (3 per 3 s)', lim: new FixedWindow(3, 3000) }
  ];
}

function runScenario(timesMs) {
  const limiters = makeLimiters();
  const passed = limiters.map(() => 0);
  console.log('  time    ' + limiters.map(l => l.short.padEnd(27)).join(''));
  for (const t of timesMs) {
    const cells = limiters.map((l, i) => {
      const ok = l.lim.allow(t);
      if (ok) passed[i]++;
      return ((ok ? 'PASS ' : 'REJECT ') + '(' + l.lim.left() + ')').padEnd(27);
    });
    console.log('  ' + (t / 1000).toFixed(2).padStart(5) + 's  ' + cells.join(''));
  }
  return limiters.map((l, i) => ({ name: l.name, passed: passed[i] }));
}

// ---------------------------------------------------------------------------
console.log('Step 1: ten requests, the same times as the lesson and the player');
const times = [0, 200, 400, 600, 1000, 1500, 3000, 3100, 3200, 3300];
for (const r of runScenario(times)) {
  console.log('  ' + r.name + ' passed ' + r.passed + ' of ' + times.length);
}
console.log('  The bucket earns tokens back gradually; the log forgets each request exactly 3 s later.');

// ---------------------------------------------------------------------------
console.log('\nStep 2: a burst right at a window boundary (the user was idle before)');
const burst = [2900, 2950, 2990, 3000, 3010, 3020];
const b = runScenario(burst);
console.log('  Boundary burst: fixed window passed ' + b[2].passed + ' of 6 within 120 ms (twice the burst limit)');
console.log('  Boundary burst: token bucket passed ' + b[0].passed + ' of 6');
console.log('  Boundary burst: sliding window log passed ' + b[1].passed + ' of 6');

// ---------------------------------------------------------------------------
console.log('\nStep 3: why the shared check must be atomic');
const store = { tokens: 1 };                 // one token left, kept in a shared store
const readA = store.tokens;                  // server A reads ...
const readB = store.tokens;                  // ... server B reads before A has written
const allowA = readA >= 1, allowB = readB >= 1;
store.tokens = readA - 1;                    // A writes 0
store.tokens = readB - 1;                    // B also writes 0
console.log('  server A read ' + readA + ', server B read ' + readB + ': both allowed = ' + (allowA && allowB) +
  ', store now says ' + store.tokens);
console.log('  One token, two requests passed. Fix: read, refill and take in ONE atomic step');
console.log('  (a Redis Lua script, or INCR for a fixed window).');

// ---------------------------------------------------------------------------
console.log('\nStep 4: the sliding-window counter, a cheap approximation');
function slidingCounter(prevCount, currCount, fractionIntoWindow) {
  return currCount + prevCount * (1 - fractionIntoWindow);
}
const est = slidingCounter(4, 2, 0.3);
console.log('  limit 5 per minute; previous minute had 4, this minute has 2 so far, 30% into it');
console.log('  estimate 2 + 4 x 0.7 = ' + est.toFixed(1) + ' -> ' + (est < 5 ? 'allow' : 'reject'));
console.log('  Two counters per key instead of one timestamp per request.');
console.log('\nDone.');
