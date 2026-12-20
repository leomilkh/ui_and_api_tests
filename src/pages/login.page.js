import { test } from '@playwright/test';

export class LoginPage {
    constructor(page) {
        this.page = page;
        this.emailInput = page.getByRole('textbox', { name: 'Email' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.submitButton = page.getByRole('button', { name: 'Log in' });
        this.restoreLink = page.getByRole('link', { name: 'Forgot your password?' });
        this.credentialsError = page.getByText('Incorrect email or password').first();
        this.requiredFieldError = page.getByText('Required field');
        this.invalidEmailError = page.getByText(/Check the email/);
    }

    async open() {
        await test.step('Open login page', async () => {
            await this.page.goto('login/');
        });
    }

    async login(credentials) {
        await test.step('Log in', async () => {
            await this.emailInput.fill(credentials.email);
            await this.passwordInput.fill(credentials.password);
            await this.submitButton.click();
        });
    }

    async submitEmptyForm() {
        await test.step('Submit empty login form', async () => {
            await this.submitButton.click();
        });
    }

    async goToPasswordRestore() {
        await test.step('Go to password restore page from login page', async () => {
            await this.restoreLink.click();
        });
    }
}