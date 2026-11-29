/* Lab 12 · Percentiles: why averages lie

What it shows: the mean, p50, p95 and p99 of response times, first for the 20 values
               in the lesson, then for 10,000 seeded simulated requests with slow
               outliers; also why you must never average p99s across servers.
Run it:  node 12_percentiles.js
Needs:   Node.js 18 or newer (free)
*/
'use strict';

// A small seeded random generator (mulberry32): the same numbers on every run.
function seeded(seed) {
  return function () {
    seed = (seed + 0x6D2B79F5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = seeded(42);

// Nearest-rank percentile: sort, then take the value at position ceil(p% of n).
function percentile(sorted, p) {
  const rank = Math.max(1, Math.ceil(p * sorted.length / 100 - 1e-9));
  return sorted[rank - 1];
}
const sortNums = xs => xs.slice().sort((a, b) => a - b);
const mean = xs => xs.reduce((a, b) => a + b, 0) / xs.length;
const ms = x => (Number.isInteger(x) ? String(x) : x.toFixed(2)) + ' ms';

function summary(xs) {
  const s = sortNums(xs);
  return {
    n: s.length, mean: mean(s), p50: percentile(s, 50), p90: percentile(s, 90),
    p95: percentile(s, 95), p99: percentile(s, 99), p999: percentile(s, 99.9), max: s[s.length - 1]
  };
}

// ---------------------------------------------------------------------------
console.log('Step 1: the 20 response times from the lesson');
const small = [42, 38, 45, 40, 51, 39, 44, 47, 41, 43, 46, 40, 48, 950, 42, 39, 44, 41, 380, 45];
const s1 = sortNums(small);
const sum1 = small.reduce((a, b) => a + b, 0);
console.log('  sorted: ' + s1.join(' '));
console.log('  sum = ' + sum1 + ', count = ' + small.length);
console.log('  Small example: mean = ' + ms(mean(small)));
console.log('  p50 = ' + ms(percentile(s1, 50)) + '   (rank ceil(0.50 x 20) = 10)');
console.log('  p95 = ' + ms(percentile(s1, 95)) + '  (rank ceil(0.95 x 20) = 19)');
console.log('  p99 = ' + ms(percentile(s1, 99)) + '  (rank ceil(0.99 x 20) = 20)');
const faster = small.filter(x => x < mean(small)).length;
console.log('  ' + faster + ' of 20 requests are faster than the mean: the mean describes nobody.');

// ---------------------------------------------------------------------------
console.log('\nStep 2: 10,000 simulated requests (seed 42)');
function fastRequest() {                       // 30 to 50 ms, most near 40
  return 30 + 20 * (rand() + rand() + rand()) / 3;
}
function oneRequest() {
  const r = rand();
  if (r < 0.005) return Math.round(800 + 1200 * rand());        // 0.5%: GC pause or a retry after a timeout
  if (r < 0.04) return Math.round(fastRequest() + 150 + 250 * rand()); // 3.5%: cache miss, goes to the database
  return Math.round(fastRequest());
}
const sim = Array.from({ length: 10000 }, oneRequest);
const st = summary(sim);
console.log('  mean  = ' + ms(st.mean));
console.log('  p50   = ' + ms(st.p50));
console.log('  p90   = ' + ms(st.p90));
console.log('  p95   = ' + ms(st.p95));
console.log('  p99   = ' + ms(st.p99));
console.log('  p99.9 = ' + ms(st.p999));
console.log('  max   = ' + ms(st.max));

console.log('\n  Histogram (each # is about 250 requests; a dot means only a few):');
const buckets = [[0, 50], [50, 100], [100, 200], [200, 500], [500, 1000], [1000, Infinity]];
for (const [lo, hi] of buckets) {
  const count = sim.filter(x => x >= lo && x < hi).length;
  const label = (hi === Infinity ? lo + '+ ms' : lo + '-' + hi + ' ms').padEnd(12);
  console.log('  ' + label + String(count).padStart(5) + '  ' + ('#'.repeat(Math.round(count / 250)) || (count ? '.' : '')));
}
console.log('  The mean (' + ms(st.mean) + ') sits in a gap where few requests actually are.');

// ---------------------------------------------------------------------------
console.log('\nStep 3: never average percentiles');
const slowRequest = () => Math.round(400 + 200 * rand());     // 400 to 600 ms
const servers = [
  { name: 'server A', data: Array.from({ length: 3000 }, () => Math.round(fastRequest())) },
  { name: 'server B', data: Array.from({ length: 3000 }, () => Math.round(fastRequest())) },
  { name: 'server C', data: Array.from({ length: 3000 }, () => Math.round(fastRequest())) },
  { name: 'server D', data: Array.from({ length: 1000 }, () => (rand() < 0.2 ? slowRequest() : Math.round(fastRequest()))) }
];
const p99s = servers.map(sv => {
  const p = percentile(sortNums(sv.data), 99);
  console.log('  ' + sv.name + ': ' + String(sv.data.length).padStart(4) + ' requests, p99 = ' + ms(p));
  return p;
});
const avgP99 = mean(p99s);
const allData = servers.flatMap(sv => sv.data);
const trueP99 = percentile(sortNums(allData), 99);
console.log('  average of the four p99s = ' + ms(avgP99) + '  (wrong)');
console.log('  real p99 of all requests = ' + ms(trueP99) + '  (merge the raw data or histogram buckets)');

// ---------------------------------------------------------------------------
console.log('\nStep 4: why the tail matters when one page calls many services');
for (const calls of [1, 10, 100]) {
  const chance = 1 - Math.pow(0.99, calls);
  console.log('  ' + calls + (calls === 1 ? ' call:  ' : ' parallel calls: ') + (chance * 100).toFixed(1) + '% of pages wait for at least one slow (p99) call');
}

// ---------------------------------------------------------------------------
console.log("\nStep 5: Little's law, L = arrival rate x time in system");
const rate = 200;                               // requests per second
for (const latencyMs of [Math.round(st.mean), 500]) {
  const inFlight = rate * latencyMs / 1000;
  console.log('  ' + rate + ' req/s x ' + latencyMs + ' ms = ' + inFlight + ' requests in flight on average');
}
console.log('  If latency jumps to 500 ms, a pool of 50 threads is full and requests start to queue.');
console.log('\nDone.');
