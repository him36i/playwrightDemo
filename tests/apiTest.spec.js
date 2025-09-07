const { test, expect } = require('@playwright/test');

test.only('GET /app-types with auth', async ({ request }) => {
  const response = await request.get('https://crowdbotics-slack-dev.crowdbotics.com/api/v1/app-types/', {
    headers: {
      'Authorization': 'Bearer YOUR_API_TOKEN_HERE',
    }
  });

  const data = await response.json();
  console.log(data);

  expect(response.status()).toBe(200);
});
