import { test } from '@playwright/test';

export class AccountSettingsPage {
    constructor(page) {
        this.page = page;
        this.menuLink = page.getByRole('link', { name: 'Account settings' });
        this.logoutControl = page.getByText('Log out', { exact: true });
    }

    async open() {
        await test.step('Open account settings', async () => {
            await this.menuLink.click();
        });
    }

    async logout() {
        await test.step('Log out', async () => {
            await this.logoutControl.click();
        });
    }

    textOnPage(text) {
        return this.page.getByText(text);
    }
}