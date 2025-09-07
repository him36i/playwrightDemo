// tests/CBLogin.spec.js
const { test, expect } = require('@playwright/test');
const { CBLoginPage } = require('../pages/CBLoginPage');



test('should navigate to CB login page', async ({ page }) => {
  const login = new CBLoginPage(page);

  await login.goToLogin();
  // await login.checkLoginUrl();
});
