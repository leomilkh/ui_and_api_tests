import { test as base, expect } from '@playwright/test';
import { App } from '../pages/index.js';
import { Api, isSuccess } from '../api/index.js';

const throwIfCleanupFailed = (steps) => {
    const failed = steps.filter(({ result }) => !isSuccess(result));
    if (failed.length > 0) {
        const details = failed.map(({ label, result }) => `${label} -> ${result.status}`).join('; ');
        throw new Error(`Test data cleanup failed: ${details}`);
    }
};

export const test = base.extend({
    app: async ({ page }, use) => {
        await use(new App(page));
    },

    api: async ({ playwright, baseURL }, use) => {
        const apiKey = process.env.WAZZUP_API_KEY;
        if (!apiKey) {
            throw new Error('WAZZUP_API_KEY is not set. Check your local .env file.');
        }

        const context = await playwright.request.newContext({
            baseURL,
            extraHTTPHeaders: { Authorization: `Bearer ${apiKey}` },
        });
        const api = new Api(context);

        try {
            await use(api);
        } finally {
            try {
                const restored = await api.webhooks.restore();
                const deleted = await api.users.deleteCreated();
                throwIfCleanupFailed([...restored, ...deleted]);
            } finally {
                await context.dispose();
            }
        }
    },

    anonymousApi: async ({ playwright, baseURL }, use) => {
        const context = await playwright.request.newContext({ baseURL });
        try {
            await use(new Api(context));
        } finally {
            await context.dispose();
        }
    },
});

export { expect };
