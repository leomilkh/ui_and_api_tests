import { test } from '@playwright/test';
import { toResult, isSuccess } from './response.js';

export class UsersApi {
    constructor(request) {
        this.request = request;
        this.createdIds = [];
    }

    async create(users) {
        return test.step('POST /users', async () => {
            const result = await toResult(await this.request.post('users', { data: users }), { textOnSuccess: true });
            if (isSuccess(result)) {
                this.createdIds.push(...users.filter((user) => user.id).map((user) => user.id));
            }
            return result;
        });
    }

    async getList() {
        return test.step('GET /users', async () => toResult(await this.request.get('users')));
    }

    async getById(id) {
        return test.step(`GET /users/${id}`, async () => toResult(await this.request.get(`users/${id}`)));
    }

    async delete(id) {
        const result = await test.step(`DELETE /users/${id}`, async () =>
            toResult(await this.request.delete(`users/${id}`), { textOnSuccess: true }),
        );
        if (isSuccess(result)) {
            this.createdIds = this.createdIds.filter((createdId) => createdId !== id);
        }
        return result;
    }

    async deleteCreated() {
        const steps = [];
        for (const id of [...this.createdIds]) {
            steps.push({ label: `DELETE /users/${id}`, result: await this.delete(id) });
        }
        return steps;
    }
}
