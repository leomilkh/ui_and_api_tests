import { test, expect } from '../../src/fixtures/index.js';
import { CredentialsBuilder } from '../../src/builders/index.js';

test('User can log out from account settings', async ({ app, page }) => {
    const credentials = new CredentialsBuilder().build();

    await app.login.open();
    await app.login.login(credentials);
    await app.settings.open();
    await expect(page).toHaveURL(/settings\/account/);

    await app.settings.logout();

    await expect(page).toHaveURL(/login/);
    await expect(app.login.submitButton).toBeVisible();
});
