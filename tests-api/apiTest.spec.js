const { test, expect } = require('@playwright/test');
const credentials = require('../test-data/testData4.json'); // adjust path as needed

test.only('testgetAPI', async ({ request }) => {
  // Step 1: Login using credentials from JSON
  const loginResponse = await request.post('https://crowdbotics-slack-dev.crowdbotics.com/api/v1/login/', {
    data: {
      username: credentials.username,
      password: credentials.password
    }
  });

  expect(loginResponse.ok()).toBeTruthy();

  const loginData = await loginResponse.json();
  const token = loginData.token || loginData.access; // Adjust if token field has a different name

  // Step 2: Use token to make authorized request
  const response = await request.get('https://crowdbotics-slack-dev.crowdbotics.com/api/v1/app-types/', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const data = await response.json();
  console.log(data);

  expect(response.status()).toBe(200);
});
