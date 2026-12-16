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

  it('returns a text content type', (done) => {
    request.get('http://localhost:7865', (error, response) => {
      expect(response.headers['content-type']).to.include('text/html');
      done();
    });
  });
});
