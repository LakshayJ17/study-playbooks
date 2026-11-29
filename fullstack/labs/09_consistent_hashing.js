/* Lab 09 · Consistent hashing vs modulo hashing

What it shows: when a cluster grows from 4 to 5 nodes, hash mod N moves most keys,
               while a consistent hash ring moves only about a fifth, all to the new node.
Run it:  node 09_consistent_hashing.js
Needs:   Node.js 18 or newer (free)
*/
const crypto = require('node:crypto');

// A 32-bit number from a key. MD5 is built into Node and gives the same answer every run.
// (We use it only to spread keys, not for security.)
function hash32(text) {
  return crypto.createHash('md5').update(text).digest().readUInt32BE(0);
}

const KEYS = Array.from({ length: 10000 }, (_, i) => 'user:' + i);
const FOUR = ['node-A', 'node-B', 'node-C', 'node-D'];
const FIVE = [...FOUR, 'node-E'];

// ---- Way 1: modulo hashing. node = nodes[hash % N]
function moduloOwner(nodes) {
  return key => nodes[hash32(key) % nodes.length];
}

// ---- Way 2: a consistent hash ring, with V points ("virtual nodes") per server
class Ring {
  constructor(nodes, V) {
    this.points = [];
    for (const node of nodes) {
      for (let v = 0; v < V; v++) this.points.push({ pos: hash32(node + '#' + v), node });
    }
    this.points.sort((a, b) => a.pos - b.pos);
  }

  owner(key) {
    const h = hash32(key);
    // Binary search for the first point at or after h (clockwise).
    let lo = 0, hi = this.points.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.points[mid].pos < h) lo = mid + 1; else hi = mid;
    }
    if (lo === this.points.length) lo = 0;   // past the top of the ring: wrap round
    return this.points[lo].node;
  }
}

function ringOwner(nodes, V) {
  const ring = new Ring(nodes, V);
  return key => ring.owner(key);
}

function countText(counts, names) {
  return names.map(n => `${n.slice(5)}=${counts[n] || 0}`).join(' ');
}

// ---- Step 1: follow five keys by hand
console.log('Step 1: five keys, modulo hashing');
console.log('key        hash % 4   hash % 5   result');
for (const key of KEYS.slice(0, 5)) {
  const h = hash32(key);
  const a = h % 4, b = h % 5;
  console.log(`${key.padEnd(10)} ${String(a).padStart(6)} ${String(b).padStart(10)}     ${a === b ? 'stays' : 'moves'}`);
}

// ---- Step 2: compare the three schemes on 10,000 keys
function compare(label, before, after) {
  let moved = 0;
  const movedTo = {}, load = {};
  for (const key of KEYS) {
    const a = before(key), b = after(key);
    load[b] = (load[b] || 0) + 1;
    if (a !== b) {
      moved++;
      movedTo[b] = (movedTo[b] || 0) + 1;
    }
  }
  const onlyToE = Object.keys(movedTo).every(n => n === 'node-E');
  const counts = FIVE.map(n => load[n] || 0);
  console.log(`\n${label}`);
  console.log(`  keys moved: ${moved} of ${KEYS.length} (${(100 * moved / KEYS.length).toFixed(1)}%)`);
  console.log(`  moved keys went to: ${countText(movedTo, FIVE)}`);
  console.log(`  every moved key went to node-E: ${onlyToE ? 'yes' : 'no'}`);
  console.log(`  keys per node with 5 nodes: ${countText(load, FIVE)}  (busiest ${Math.max(...counts)}, quietest ${Math.min(...counts)})`);
  return { moved, onlyToE };
}

console.log('\nStep 2: grow from 4 to 5 nodes and count the keys that move');
console.log(`The best possible: only the new node's fair share moves, 1/5 of ${KEYS.length} = ${KEYS.length / 5} keys.`);

const mod = compare('Modulo hashing (hash % N)', moduloOwner(FOUR), moduloOwner(FIVE));
const plain = compare('Consistent hashing, 1 point per node', ringOwner(FOUR, 1), ringOwner(FIVE, 1));
const vnodes = compare('Consistent hashing, 100 virtual nodes per node', ringOwner(FOUR, 100), ringOwner(FIVE, 100));

// ---- Step 3: the summary
console.log('\nStep 3: summary');
console.log(`  modulo moved ${mod.moved} keys, to every node, not just the new one.`);
console.log(`  a plain ring moved ${plain.moved}: only keys on the arc E took over, but one arc can be any size.`);
console.log(`  100 virtual nodes moved ${vnodes.moved}: close to the ideal ${KEYS.length / 5}, and the load is far more even.`);
console.log(`  ring property holds (moved keys only go to the new node): ${plain.onlyToE && vnodes.onlyToE ? 'yes' : 'no'}`);
