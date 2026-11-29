/* Lab 06 · Passwords and JWTs by hand

What it shows: how a server stores a password safely (scrypt with a random salt), then signs and
  verifies an HS256 JWT with node:crypto, and catches a tampered token, an expired token and alg "none".
Run it:  node 06_jwt.js
Needs:   Node.js 18 or newer (free)
*/
const crypto = require('node:crypto');

// ---------- Part 1: never store the password itself ----------

function hashPassword(password) {
  const salt = crypto.randomBytes(16);                  // a new random salt for every user
  const hash = crypto.scryptSync(password, salt, 64);   // scrypt is slow on purpose, like bcrypt or argon2
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
}

function checkPassword(password, stored) {
  const [, saltHex, hashHex] = stored.split('$');
  const expected = Buffer.from(hashHex, 'hex');
  const actual = crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), expected.length);
  return crypto.timingSafeEqual(actual, expected);      // compares in constant time
}

console.log('Part 1: storing passwords\n');
const users = {
  u1: { name: 'Asha', stored: hashPassword('india123') },
  u2: { name: 'Ravi', stored: hashPassword('india123') }   // same password as Asha
};
const [, saltHex, hashHex] = users.u1.stored.split('$');
console.log(`Asha's row stores "scrypt$<salt>$<hash>": salt ${saltHex.length} hex chars, hash ${hashHex.length} hex chars`);
console.log('The text "india123" appears in the row:', users.u1.stored.includes('india123'));
console.log('Asha and Ravi chose the same password. Same stored value?', users.u1.stored === users.u2.stored);
console.log('Login as Asha with "india12":  ', checkPassword('india12', users.u1.stored) ? 'accepted' : 'rejected');
console.log('Login as Asha with "india123": ', checkPassword('india123', users.u1.stored) ? 'accepted' : 'rejected');

// ---------- Part 2: a JWT, signed and checked by hand ----------

// In a real app the secret is a long random value read from an environment variable.
const SECRET = 'lab-06-demo-secret-use-32-random-bytes-in-real-apps';
const NOW = 1795910400;                                  // a fixed clock: 29 Nov 2026, 00:00 UTC

const encode = obj => Buffer.from(JSON.stringify(obj)).toString('base64url');
const decode = part => JSON.parse(Buffer.from(part, 'base64url').toString('utf8'));
const hmac = text => crypto.createHmac('sha256', SECRET).update(text).digest();

function signJwt(payload) {
  const head = encode({ alg: 'HS256', typ: 'JWT' });
  const body = encode(payload);
  const signature = hmac(`${head}.${body}`).toString('base64url');
  return `${head}.${body}.${signature}`;
}

function verifyJwt(token, nowSeconds) {
  const parts = token.split('.');
  if (parts.length !== 3) return { ok: false, reason: 'a JWT has exactly 3 parts' };
  const [head, body, signature] = parts;
  let header, payload;
  try { header = decode(head); payload = decode(body); } catch { return { ok: false, reason: 'not valid base64url JSON' }; }
  // 1. Only accept the one algorithm we use. Never let the token choose.
  if (header.alg !== 'HS256') return { ok: false, reason: `algorithm "${header.alg}" is not allowed` };
  // 2. Recompute the signature and compare. If one character changed, it will not match.
  const expected = hmac(`${head}.${body}`);
  const given = Buffer.from(signature, 'base64url');
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) {
    return { ok: false, reason: 'signature does not match' };
  }
  // 3. Only now trust the payload: check the expiry time.
  if (typeof payload.exp !== 'number' || nowSeconds >= payload.exp) return { ok: false, reason: 'token has expired' };
  return { ok: true, payload };
}

function show(label, result) {
  console.log(`${label.padEnd(40)} -> ${result.ok ? 'VALID, user ' + result.payload.sub + ', role ' + result.payload.role : 'REJECTED: ' + result.reason}`);
}

console.log('\nPart 2: Asha logged in, so the server gives her a token\n');
const payload = { sub: 'u1', name: 'Asha', role: 'user', iat: NOW, exp: NOW + 15 * 60 };
const token = signJwt(payload);
const [head, body, signature] = token.split('.');
console.log('clock now        :', new Date(NOW * 1000).toISOString());
console.log('header  (decoded):', JSON.stringify(decode(head)));
console.log('payload (decoded):', JSON.stringify(decode(body)));
console.log('token = header.payload.signature');
console.log(token);
console.log(`lengths: header ${head.length}, payload ${body.length}, signature ${signature.length} characters`);
console.log('\nWe decoded the header and payload above without the secret: they are only encoded, not');
console.log('encrypted. Anyone holding the token can read them, so never put a password in a JWT.');

console.log('\nPart 3: the server checks tokens on later requests\n');
show('1 minute later, the real token', verifyJwt(token, NOW + 60));

// An attacker edits the payload to become an admin, but cannot make a new signature.
const forgedBody = encode({ ...payload, role: 'admin' });
show('payload edited to role "admin"', verifyJwt(`${head}.${forgedBody}.${signature}`, NOW + 60));

// The attacker guesses the secret and signs again. A wrong secret gives a wrong signature.
const guessed = crypto.createHmac('sha256', 'secret').update(`${head}.${forgedBody}`).digest('base64url');
show('re-signed with a guessed secret', verifyJwt(`${head}.${forgedBody}.${guessed}`, NOW + 60));

// The old "alg: none" trick: no signature at all.
show('header changed to alg "none"', verifyJwt(`${encode({ alg: 'none', typ: 'JWT' })}.${forgedBody}.`, NOW + 60));

show('15 minutes and 1 second later', verifyJwt(token, NOW + 15 * 60 + 1));
show('garbage instead of a token', verifyJwt('hello', NOW));

console.log('\nAn expired access token is normal: the app quietly uses its refresh token to get a new one.');
const fresh = signJwt({ ...payload, iat: NOW + 901, exp: NOW + 901 + 15 * 60 });
show('after a refresh, checked at +16 min', verifyJwt(fresh, NOW + 16 * 60));
console.log('\nDone.');
