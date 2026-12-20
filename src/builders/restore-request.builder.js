import { faker } from '@faker-js/faker';

export class RestoreRequestBuilder {
    constructor() {
        this.request = {};
    }

    withEmail() {
        const local = faker.string.alphanumeric({ length: 10, casing: 'lower' });
        this.request.email = `autotest.${local}@example.com`;
        return this;
    }

    build() {
        return { ...this.request };
    }
}
