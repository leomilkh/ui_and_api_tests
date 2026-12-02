export class WebhooksConfigBuilder {
    constructor() {
        this.config = {
            webhooksUri: process.env.WEBHOOKS_URI,
            subscriptions: {
                messagesAndStatuses: true,
                contactsAndDealsCreation: false,
                channelsUpdates: true,
                wabaTemplatesStatus: false,
            },
        };
    }

    build() {
        if (!this.config.webhooksUri) {
            throw new Error('WEBHOOKS_URI is not set. Check your local .env file.');
        }
        return structuredClone(this.config);
    }
}