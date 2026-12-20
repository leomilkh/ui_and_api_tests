export const isSuccess = (result) => result.status >= 200 && result.status < 300;

// Контракт Wazzup API: успешный ответ некоторых методов - текст "OK", ошибки - всегда JSON.
// textOnSuccess: true  - тело успешного ответа читается как текст, остальные ответы обязаны быть валидным JSON.
// По умолчанию любой непустой ответ обязан быть валидным JSON.
export const toResult = async (response, { textOnSuccess = false } = {}) => {
    const raw = await response.body();

    let body;
    if (textOnSuccess && response.ok()) {
        body = raw.toString('utf8');
    } else if (raw.length > 0) {
        try {
            body = await response.json();
        } catch (error) {
            const contentType = response.headers()['content-type'];
            const preview = raw.toString('utf8', 0, 200);
            throw new Error(
                `${response.url()}: status ${response.status()}, content-type "${contentType}", ` +
                    `body is not valid JSON: ${preview}`,
                { cause: error },
            );
        }
    }

    return { status: response.status(), headers: response.headers(), body };
};
