import { faker } from '@faker-js/faker';

export class ApiUserBuilder {
    constructor() {
        this.user = {
            id: `autotest-${faker.string.uuid()}`,
            name: `Autotest ${faker.person.fullName()}`,
        };
    }

    static buildMany(count) {
        return Array.from({ length: count }, () => new ApiUserBuilder().build());
    }

    build() {
        return { ...this.user };
    }
}