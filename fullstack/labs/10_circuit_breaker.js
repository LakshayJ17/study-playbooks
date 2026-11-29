/* Lab 10 · A circuit breaker over a flaky service

What it shows: a circuit breaker watches calls to a flaky fake payment service, opens to fail
               fast while the service is down, then lets trial calls through before closing again.
               It ends with retry delays using exponential backoff and jitter.
Run it:  node 10_circuit_breaker.js
Needs:   Node.js 18 or newer (free)
*/

// ---- A seeded random number generator, so every run prints exactly the same lines
function seededRandom(seed) {
  return function () {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- A fake clock: nothing really waits, so the lab finishes at once
let now = 0;                 // milliseconds
const TIMEOUT_MS = 1000;     // our client gives up on a call after 1 second

// ---- The fake payment service
// Normally it answers in 80 ms but fails about 1 call in 10 (it is flaky).
// From 5 s to 12 s it is down: every call hangs until our 1 s timeout.
const random = seededRandom(58);
const flakyAt = Array.from({ length: 21 }, () => random() < 0.1);   // one coin flip per second

function paymentService() {
  if (now >= 5000 && now < 12000) return { ok: false, ms: TIMEOUT_MS, why: 'timeout' };
  if (flakyAt[now / 1000]) return { ok: false, ms: 80, why: 'HTTP 503 (flaky)' };
  return { ok: true, ms: 80, why: 'paid' };
}

class CircuitBreaker {
  constructor({ windowSize, minCalls, failureRatePct, openMs, trialCalls }) {
    Object.assign(this, { windowSize, minCalls, failureRatePct, openMs, trialCalls });
    this.state = 'CLOSED';
    this.window = [];        // the last few results: true = success, false = failure
    this.openedAt = 0;
    this.trialsLeft = 0;
    this.log = [];
  }

  moveTo(state, reason) {
    this.log.push(`         ${this.state} -> ${state}: ${reason}`);
    this.state = state;
  }

  trip(reason) {
    this.moveTo('OPEN', reason);
    this.openedAt = now;
  }

  call(fn) {
    if (this.state === 'OPEN') {
      if (now - this.openedAt < this.openMs) {
        return { ok: false, ms: 0, why: 'rejected by the breaker (fast fail)', rejected: true };
      }
      this.moveTo('HALF_OPEN', `${this.openMs} ms have passed, let ${this.trialCalls} trial calls through`);
      this.trialsLeft = this.trialCalls;
    }

    this.handledIn = this.state;   // the state that lets this call through
    const result = fn();

    if (this.state === 'HALF_OPEN') {
      if (!result.ok) this.trip('a trial call failed, the service is still unwell');
      else if (--this.trialsLeft === 0) {
        this.window = [];
        this.moveTo('CLOSED', `${this.trialCalls} trial calls succeeded`);
      }
      return result;
    }

    // CLOSED: remember the result and check the failure rate over the window
    this.window.push(result.ok);
    if (this.window.length > this.windowSize) this.window.shift();
    const failures = this.window.filter(ok => !ok).length;
    const pct = Math.round(100 * failures / this.window.length);
    if (this.window.length >= this.minCalls && pct >= this.failureRatePct) {
      this.trip(`${failures} of the last ${this.window.length} calls failed (${pct}%)`);
    }
    return result;
  }
}

// ---- Part 1: one call per second for 20 seconds, with and without a breaker
function simulate(useBreaker, print) {
  const breaker = new CircuitBreaker({ windowSize: 6, minCalls: 4, failureRatePct: 50, openMs: 3000, trialCalls: 2 });
  const totals = { reached: 0, rejected: 0, waitedMs: 0, paid: 0 };
  for (let t = 0; t <= 20000; t += 1000) {
    now = t;
    const before = breaker.state;
    const r = useBreaker ? breaker.call(paymentService) : paymentService();
    if (r.rejected) totals.rejected++; else totals.reached++;
    if (r.ok) totals.paid++;
    totals.waitedMs += r.ms;
    if (print) {
      // a move to HALF_OPEN happens before the call; other moves happen after it
      const pre = breaker.log.filter(l => l.includes('-> HALF_OPEN'));
      pre.forEach(l => console.log(l));
      const state = r.rejected ? before : breaker.handledIn;
      console.log(`t=${String(t / 1000).padStart(2)}s  ${state.padEnd(9)}  ${r.ok ? 'ok  ' : 'FAIL'}  ${r.why} (${r.ms} ms)`);
      breaker.log.filter(l => !pre.includes(l)).forEach(l => console.log(l));
      breaker.log = [];
    }
  }
  return totals;
}

console.log('Part 1: a call every second. The service is down from 5 s to 12 s.');
console.log('Breaker: open when 50% of the last 6 calls fail (at least 4 calls); stay open 3 s; 2 trial calls.\n');
const withBreaker = simulate(true, true);
const without = simulate(false, false);

const row = (label, a, b) => console.log(label.padEnd(28) + String(a).padStart(12) + String(b).padStart(17));
console.log('');
row('Summary', 'with breaker', 'without breaker');
row('calls reaching the service', withBreaker.reached, without.reached);
row('calls rejected fast', withBreaker.rejected, without.rejected);
row('successful payments', withBreaker.paid, without.paid);
row('total time callers waited', withBreaker.waitedMs + ' ms', without.waitedMs + ' ms');
console.log('The breaker turns slow 1 s timeouts into instant failures and gives the service room to recover.');

// ---- Part 2: retry delays with exponential backoff and "full jitter"
// delay = random number between 0 and min(cap, base * 2^attempt)
console.log('\nPart 2: retry delays, base 100 ms, cap 2000 ms');
const jitter = seededRandom(11);
const BASE = 100, CAP = 2000;
for (let attempt = 0; attempt < 5; attempt++) {
  const ceiling = Math.min(CAP, BASE * 2 ** attempt);
  const delay = Math.floor(jitter() * ceiling);
  console.log(`retry ${attempt + 1}: wait between 0 and ${String(ceiling).padStart(4)} ms, this time ${delay} ms`);
}

console.log('\nWhy jitter: 4 clients fail at the same moment and retry 3 times.');
const plainTimes = [], jitterTimes = [];
for (let c = 0; c < 4; c++) {
  let a = 0, b = 0;
  const pa = [], pb = [];
  for (let attempt = 0; attempt < 3; attempt++) {
    a += BASE * 2 ** attempt;                                     // no jitter
    b += Math.floor(jitter() * Math.min(CAP, BASE * 2 ** attempt)); // full jitter
    pa.push(a); pb.push(b);
  }
  plainTimes.push(pa.join(', '));
  jitterTimes.push(pb.join(', '));
}
console.log(`no jitter, retry times in ms:   ${plainTimes.join(' | ')}`);
console.log(`full jitter, retry times in ms: ${jitterTimes.join(' | ')}`);
const sameMoment = new Set(plainTimes).size === 1;
console.log(`without jitter all 4 clients retry at the same moments: ${sameMoment ? 'yes' : 'no'}`);
