const request = require('request');
const { expect } = require('chai');

describe('Index page', () => {
  it('returns the correct status code', (done) => {
    request.get('http://localhost:7865', (error, response) => {
      expect(response.statusCode).to.equal(200);
      done();
    });
  });

  it('returns the correct result', (done) => {
    request.get('http://localhost:7865', (error, response, body) => {
      expect(body).to.equal('Welcome to the payment system');
      done();
    });
  });
});

describe('Cart page', () => {
  it('returns status code 200 when :id is a number', (done) => {
    request.get('http://localhost:7865/cart/12', (error, response) => {
      expect(response.statusCode).to.equal(200);
      done();
    });
  });

  it('returns the payment methods message when :id is a number', (done) => {
    request.get('http://localhost:7865/cart/12', (error, response, body) => {
      expect(body).to.equal('Payment methods for cart 12');
      done();
    });
  });

  it('returns status code 404 when :id is NOT a number', (done) => {
    request.get('http://localhost:7865/cart/hello', (error, response) => {
      expect(response.statusCode).to.equal(404);
      done();
    });
  });

  it('returns status code 404 when :id mixes digits and letters', (done) => {
    request.get('http://localhost:7865/cart/12abs', (error, response) => {
      expect(response.statusCode).to.equal(404);
      done();
    });
  });
});


describe('Available payments', () => {
  it('returns status code 200', (done) => {
    request.get('http://localhost:7865/available_payments', (error, response) => {
      expect(response.statusCode).to.equal(200);
      done();
    });
  });

  it('returns the payment methods object', (done) => {
    request.get({ url: 'http://localhost:7865/available_payments', json: true }, (error, response, body) => {
      expect(body).to.deep.equal({
        payment_methods: { credit_cards: true, paypal: false },
      });
      done();
    });
  });
});

describe('Login', () => {
  it('returns status code 200', (done) => {
    request.post({ url: 'http://localhost:7865/login', json: { userName: 'Betty' } }, (error, response) => {
      expect(response.statusCode).to.equal(200);
      done();
    });
  });

  it('returns Welcome Betty', (done) => {
    request.post({ url: 'http://localhost:7865/login', json: {userName: 'Betty' } }, (error, response, body) => {
      expect(body).to.equal('Welcome Betty');
      done();
    });
  });
});
