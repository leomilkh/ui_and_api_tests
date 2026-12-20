import { test } from '@playwright/test';

export class RestorePage {
    constructor(page) {
        this.page = page;
        this.emailInput = page.getByRole('textbox', { name: 'Email' });
        this.getInstructionButton = page.getByRole('button', { name: 'Get the instruction' });
        this.confirmationTitle = page.getByText('Check your email', { exact: true });
    }

    async restorePassword(email) {
        await test.step('Request password restore instructions', async () => {
            await this.emailInput.fill(email);
            await this.getInstructionButton.click();
        });
    }

    confirmationEmail(email) {
        return this.page.getByText(email, { exact: true });
    }
}
