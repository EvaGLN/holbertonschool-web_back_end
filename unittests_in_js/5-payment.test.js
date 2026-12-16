const sinon = require('sinon');
const { expect } = require('chai');
const sendPaymentRequestToApi = require('./5-payment.js');

  describe('sendPaymentRequestToApi', () => {
    let spy;
    beforeEach(() => {
      spy = sinon.spy(console, 'log');
    });
    afterEach(() => {
      spy.restore();
    });
    it('logs The total is: 120 for 100 and 20', () => {
      sendPaymentRequestToApi(100, 20);
      expect(spy.calledWith('The total is: 120')).to.be.true;
      expect(spy.calledOnce).to.be.true;
    });
    it('logs The total is: 20 for 10 and 10', () => {
      sendPaymentRequestToApi(10, 10);
      expect(spy.calledWith('The total is: 20')).to.be.true,
      expect(spy.calledOnce).to.be.true;
    });
  });
  