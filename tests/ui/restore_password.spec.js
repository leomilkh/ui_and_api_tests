import { test, expect } from '../../src/fixtures/index.js';
import { RestoreRequestBuilder } from '../../src/builders/index.js';

test('User can go to password restore page and request instructions', async ({ app, page }) => {
    const request = new RestoreRequestBuilder().withEmail().build();

    await app.login.open();
    await app.login.goToPasswordRestore();

    await expect(page).toHaveURL(/restore/);
    await expect(app.restore.emailInput).toBeVisible();
    await expect(app.restore.getInstructionButton).toBeVisible();

    await app.restore.restorePassword(request.email);

    await expect(app.restore.confirmationTitle).toBeVisible();
    await expect(app.restore.confirmationEmail(request.email)).toBeVisible();
});
