/* Lab 07 · Unit tests with node:test

What it shows: a small cart-total function tested with node:test and node:assert. A new test for
  an edge case fails first (red), the function is fixed (green), and the full suite then passes.
Run it:  node 07_unit_tests.js
Needs:   Node.js 18 or newer (free)
*/
const test = require('node:test');
const assert = require('node:assert/strict');

// ---------- The code under test, version 1 ----------
// items: [{ name, price, qty }] with prices in whole rupees.
// coupon (optional): { percent: 10 } or { flat: 100 }.
function cartTotalV1(items, coupon = {}) {
  let subtotal = 0;
  for (const item of items) {
    if (!Number.isInteger(item.qty) || item.qty < 0) throw new RangeError(`bad quantity for ${item.name}`);
    subtotal += item.price * item.qty;
  }
  const discount = coupon.percent ? Math.round(subtotal * coupon.percent / 100) : coupon.flat || 0;
  return subtotal - discount;
}

// ---------- Step 1: worked example by hand ----------
const basket = [{ name: 'Pen', price: 20, qty: 3 }, { name: 'Notebook', price: 45, qty: 2 }];
console.log('Step 1: one worked example');
console.log('  Pen 20 x 3 = 60, Notebook 45 x 2 = 90, subtotal = 150');
console.log(`  cartTotalV1(basket)                 = ${cartTotalV1(basket)}`);
console.log(`  cartTotalV1(basket, { percent: 10 }) = ${cartTotalV1(basket, { percent: 10 })}   (150 - 15)`);

// ---------- Step 2: red. Write the test for an edge case before fixing anything ----------
// A Rs 100 flat coupon on a Rs 60 cart. The shop should charge 0, never a negative amount.
console.log('\nStep 2 (red): new test "a big flat coupon never makes the total negative"');
try {
  assert.equal(cartTotalV1([{ name: 'Pen', price: 20, qty: 3 }], { flat: 100 }), 0);
  console.log('  passed');
} catch (err) {
  // We catch the failure here only so the lab keeps running. A test runner would show it as failed.
  console.log(`  FAILED: expected ${err.expected}, but cartTotalV1 returned ${err.actual}`);
}

// ---------- Step 3: green. The smallest change that makes the test pass ----------
function cartTotal(items, coupon = {}) {
  let subtotal = 0;
  for (const item of items) {
    if (!Number.isInteger(item.qty) || item.qty < 0) throw new RangeError(`bad quantity for ${item.name}`);
    subtotal += item.price * item.qty;
  }
  const discount = coupon.percent ? Math.round(subtotal * coupon.percent / 100) : coupon.flat || 0;
  return Math.max(0, subtotal - discount);   // the fix: clamp at zero
}
console.log('\nStep 3 (green): cartTotal now ends with Math.max(0, subtotal - discount)');
console.log(`  cartTotal(60 rupee cart, { flat: 100 }) = ${cartTotal([{ name: 'Pen', price: 20, qty: 3 }], { flat: 100 })}`);

// ---------- Step 4: the whole suite runs with node:test ----------
// Each test: Arrange (make the input), Act (call the function), Assert (check the answer).
console.log('\nStep 4: node:test runs every test against the fixed cartTotal\n');

test('adds price times quantity for every item', () => {
  const total = cartTotal(basket);
  assert.equal(total, 150);
});

test('an empty cart costs 0', () => {
  assert.equal(cartTotal([]), 0);
});

test('a 10 percent coupon takes 15 off a 150 cart', () => {
  assert.equal(cartTotal(basket, { percent: 10 }), 135);
});

test('a big flat coupon never makes the total negative', () => {
  assert.equal(cartTotal([{ name: 'Pen', price: 20, qty: 3 }], { flat: 100 }), 0);
});

test('a quantity of 0 adds nothing', () => {
  assert.equal(cartTotal([{ name: 'Pen', price: 20, qty: 0 }]), 0);
});

test('a negative quantity is rejected', () => {
  assert.throws(() => cartTotal([{ name: 'Pen', price: 20, qty: -1 }]), RangeError);
});

test('a fractional quantity is rejected', () => {
  assert.throws(() => cartTotal([{ name: 'Pen', price: 20, qty: 1.5 }]), /bad quantity for Pen/);
});
