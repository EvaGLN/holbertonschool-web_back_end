const { expect } = require('chai');
const getPaymentTokenFromAPI = require('./6-payment_token.js');

describe('getPaymentTokenFromAPI', () => {
  it('returns a resolved promise with the data object when success is true', (done) => {
    getPaymentTokenFromAPI(true)
    .then((response) => {
      expect(response).to.eql({ data: 'Successful response from the API' });
      done();
    })
    .catch(done);
  });
});
