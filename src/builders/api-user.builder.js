import { faker } from '@faker-js/faker';

export class ApiUserBuilder {
    constructor() {
        this.user = {};
    }

    static buildMany(count) {
        return Array.from({ length: count }, () => new ApiUserBuilder().withId().withName().build());
    }

    withId() {
        this.user.id = `autotest-${faker.string.uuid()}`;
        return this;
    }

    withName() {
        this.user.name = `Autotest ${faker.person.fullName()}`;
        return this;
    }

    build() {
        return { ...this.user };
    }
}
