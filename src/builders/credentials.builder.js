import { faker } from '@faker-js/faker';

export class CredentialsBuilder {
    constructor() {
        this.credentials = {
            email: process.env.WAZZUP_UI_EMAIL,
            password: process.env.WAZZUP_UI_PASSWORD,
        };
    }

    withWrongPassword() {
        this.credentials.password = faker.internet.password({ length: 16 });
        return this;
    }

    build() {
        if (!this.credentials.email || !this.credentials.password) {
            throw new Error('UI credentials are not configured. Check your local .env file.');
        }
        return { ...this.credentials };
    }
}