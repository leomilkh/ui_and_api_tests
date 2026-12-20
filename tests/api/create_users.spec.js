import { test, expect } from '../../src/fixtures/index.js';
import { ApiUserBuilder } from '../../src/builders/index.js';

test('Can create five users with a single request', async ({ api }) => {
    const users = ApiUserBuilder.buildMany(5);

    const created = await api.users.create(users);
    expect(created.status).toBe(200);

    const list = await api.users.getList();
    expect(list.status).toBe(200);
    for (const user of users) {
        expect(list.body).toContainEqual(expect.objectContaining({ id: user.id, name: user.name }));
    }
});