// BrandFlow Enquiry API Test Suite
// Tests for POST /api/enquiry endpoint

describe('BrandFlow Enquiry API', function() {

    pm.test("Status code is 201 on successful enquiry", function() {
        pm.expect(pm.response.responseCode.code).to.eql(201);
    });

    pm.test("Response has correct content type", function() {
        pm.expect(pm.response.headers.get('Content-Type')).to.include('application/json');
    });

    pm.test("Success response has message property", function() {
        const jsonData = pm.response.json();
        pm.expect(jsonData).to.have.property('message');
        pm.expect(jsonData.message).to.include('Thank you');
    });

    pm.test("Response cache control is no-store", function() {
        pm.expect(pm.response.headers.get('Cache-Control')).to.include('no-store');
    });

});

describe('Enquiry Validation Tests', function() {

    pm.test("400 response for missing required fields", function() {
        pm.expect(pm.response.responseCode.code).to.eql(400);
    });

    pm.test("400 response for invalid email format", function() {
        pm.expect(pm.response.responseCode.code).to.eql(400);
    });

    pm.test("400 response when privacy not acknowledged", function() {
        pm.expect(pm.response.responseCode.code).to.eql(400);
    });

    pm.test("413 response for brief over 4000 characters", function() {
        pm.expect(pm.response.responseCode.code).to.eql(413);
    });

});

describe('Rate Limiting Tests', function() {

    pm.test("429 response after rate limit exceeded", function() {
        pm.expect(pm.response.responseCode.code).to.eql(429);
    });

    pm.test("Rate limit error message is clear", function() {
        const responseBody = pm.response.text();
        pm.expect(responseBody).to.include('ten minutes');
    });

});
