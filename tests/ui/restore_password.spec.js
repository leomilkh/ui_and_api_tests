import { test, expect } from '../../src/fixtures/index.js';
import { RestoreRequestBuilder } from '../../src/builders/index.js';

test('User can request password restore instructions', async ({ app }) => {
    const request = new RestoreRequestBuilder().withEmail().build();

    await app.login.open();
    await app.login.goToPasswordRestore();
    await app.restore.restorePassword(request.email);

    await expect(app.restore.confirmationTitle).toBeVisible();
    await expect(app.restore.confirmationEmail(request.email)).toBeVisible();
});
