 const { test, expect } = require('../tests/loginfixture');

test('Verify Products page after login', async ({ loggedInPage }) => {

  await expect(loggedInPage.locator('.title')).toHaveText('Products');

});
