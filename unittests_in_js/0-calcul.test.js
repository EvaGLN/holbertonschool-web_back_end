const assert = require('assert');
const calculateNumber = require('./0-calcul.js');

describe('calcuteNumber', () => {
  it('adds two integers', () => {
    assert.strictEqual(calculateNumber(1, 3), 4);
  });
  it('rounds b up (3.7 becomes 4)', () => {
    assert.strictEqual(calculateNumber(1, 3.7), 5);
  });
  it('rounds a up (1.6 becomes 2)', () => {
    assert.strictEqual(calculateNumber(1.6, 3), 5);
  });
  it('rounds down below .5 (1.4 becomes 1)', () => {
    assert.strictEqual(calculateNumber(1.4, 3.4), 4);
  });
  it('rounds exactly .5 up (1.5 becomes 2)', () => {
    assert.strictEqual(calculateNumber(1.5, 3.7), 6);
  });
  it('rounds negative numbers (-1.2 becomes -1, -3.7 becomes -4)', () => {
    assert.strictEqual(calculateNumber(-1.2, -3.7), -5);
  });
  it('rounds -1.5 up to -1', () => {
    assert.strictEqual(calculateNumber(-1.5, 0), -1);
  });
  it('returns 0 for 0 and 0', () => {
    assert.strictEqual(calculateNumber(0, 0), 0);
  });
});
