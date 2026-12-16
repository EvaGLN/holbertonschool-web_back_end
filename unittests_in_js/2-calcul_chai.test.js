const { expect } = require('chai');
const calculateNumber = require('./2-calcul_chai.js');

describe('calculateNumber', () => {
  describe('SUM', () => {
    it('adds two integers', () => {
      expect(calculateNumber('SUM', 1, 3)).to.equal(4);
    });
    it('rounds both numbers before adding', () => {
      expect(calculateNumber('SUM', 1.4, 4.5)).to.equal(6);
    });
  });
  describe('SUBTRACT', () => {
    it('subtracts two integers', () => {
      expect(calculateNumber('SUBTRACT', 5, 3)).to.equal(2);
    });
    it('rounds both numbers before subtracting', () => {
      expect(calculateNumber('SUBTRACT', 1.4, 4.5)).to.equal(-4);
    });
  });
  describe('DIVIDE', () => {
    it('divides two integers', () => {
      expect(calculateNumber('DIVIDE', 10, 2)).to.equal(5);
    });
    it('rounds both numbers before dividing', () => {
      expect(calculateNumber('DIVIDE', 1.4, 4.5)).to.equal(0.2);
    });
    it('returns Error when b is 0', () => {
      expect(calculateNumber('DIVIDE', 1.4, 0)).to.equal('Error');
    });
    it('returns Error when b rounds to 0 (0.4)', () => {
      expect(calculateNumber('DIVIDE', 8, 0.4)).to.equal('Error');
    });
    it('returns 0 when a is 0', () => {
      expect(calculateNumber("DIVIDE", 0, 5)).to.equal(0);
    });
  });
});
