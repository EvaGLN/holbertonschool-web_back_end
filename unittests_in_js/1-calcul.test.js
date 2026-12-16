const assert = require('assert');
const calculateNumber = require('./1-calcul.js');

describe('calculateNumber', () => {
  describe('Sum', () => {
    it('adds two integers', () => {
      assert.strictEqual(calculateNumber('SUM', 1, 3), 4);
    });
    it('rounds both numbers before adding', () => {
      assert.strictEqual(calculateNumber('SUM', 1.4, 4.5), 6);
    });
  });
  describe('SUBSTRACT', () => {
    it('substracts two integers', () => {
      assert.strictEqual(calculateNumber('SUBSTRACT', 5, 3), 2);
    });
    it('rounds both numbers before substracting', () => {
      assert.strictEqual(calculateNumber('SUBSTRACT', 1.4, 4.5), -4);
    });
  });
  describe('DIVIDE', () => {
    it('divides two integers', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 10, 2), 5);
    });
    it('rounds both numbers before dividing', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 1.4, 4.5), 0.2);
    });
    it('returns Error when b is 0', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 1.4, 0), 'Error');
    });
    it('returns Error when b rounds to 0 (0.4)', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 8, 0.4), 'Error');
    });
    it('returns 0 when a is 0', () => {
      assert.strictEqual(calculateNumber("DIVIDE", 0, 5), 0);
    });
  });
});
