import { test } from '@playwright/test';

export class LoginPage {
    constructor(page) {
        this.page = page;
        this.emailInput = page.getByRole('textbox', { name: 'Email' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.submitButton = page.getByRole('button', { name: 'Log in' });
        this.signupLink = page.getByRole('link', { name: 'Sign up' });
        this.restoreLink = page.getByRole('link', { name: 'Forgot your password?' });
        this.credentialsError = page.getByText('Incorrect email or password').first();
        this.requiredFieldError = page.getByText('Required field');
        this.invalidEmailError = page.getByText(/Check the email/);
    }

    async login(credentials) {
        await test.step('Log in', async () => {
            await this.#open();
            await this.emailInput.fill(credentials.email);
            await this.passwordInput.fill(credentials.password);
            await this.submitButton.click();
        });
    }

    async submitEmptyForm() {
        await test.step('Submit empty login form', async () => {
            await this.#open();
            await this.submitButton.click();
        });
    }

    async goToSignup() {
        await test.step('Go to signup page from login page', async () => {
            await this.#open();
            await this.signupLink.click();
        });
    }

    async goToPasswordRestore() {
        await test.step('Go to password restore page from login page', async () => {
            await this.#open();
            await this.restoreLink.click();
        });
    }

    async #open() {
        await this.page.goto('login/');
    }
}