# Wazzup UI and API Automated Tests

Playwright + JavaScript project: 5 UI tests (login, wrong password, empty form, password restore, logout) and 5 API tests (users and webhooks) for Wazzup. Results go to Allure TestOps and Allure Report, run summaries go to Telegram.

## Structure 

```text
src/
  pages/      Page Objects + App facade (provided to tests by the `app` fixture)
  api/        API services (users, webhooks) + Api facade (`api` fixture)
  builders/   Test data builders (Faker is used only here)
  fixtures/   app, api, anonymousApi
tests/
  ui/         5 UI tests
  api/        5 API tests
.github/workflows/tests.yml   CI: tests, Allure, Telegram
```

Assertions (`expect`) are only in tests; secrets are only in `.env`.

## Installation and run

Node.js 22.18 or newer.

```bash
git clone https://github.com/leomilkh/ui_and_api_tests.git
cd ui_and_api_tests
npm ci
npx playwright install chromium
cp .env.example .env    # fill in the values below
npx playwright test
```

Run one group: `--project=ui` or `--project=api`.

| `.env` variable | Description |
|---|---|
| `WAZZUP_UI_EMAIL`, `WAZZUP_UI_PASSWORD` | Wazzup test account credentials |
| `WAZZUP_API_KEY` | API key (CRM Integration → API → Advanced) |
| `WEBHOOKS_URI` | URL that returns HTTP 200 to POST (e.g. from webhook.site) |

Account requirements: API integration enabled, interface language English. The signup form is not tested (it would create real accounts).

## CI

`.github/workflows/tests.yml` runs on push and pull request to `main`: tests run through `allurectl watch` (results go to Allure TestOps), the Allure Report is published to GitHub Pages from `main`, and a summary is sent to Telegram.

Repository secrets: the four `.env` variables above, `ALLURE_ENDPOINT`, `ALLURE_TOKEN`, `ALLURE_PROJECT_ID`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`.

## Reports

Allure Report:

<img src="https://raw.githubusercontent.com/leomilkh/ui_and_api_tests/refs/heads/main/allure_report1.png" height="450" />

Allure TestOps:

<img src="https://raw.githubusercontent.com/leomilkh/ui_and_api_tests/refs/heads/main/alluretestops_report.png" />

Telegram notification:

<img src="https://raw.githubusercontent.com/leomilkh/ui_and_api_tests/refs/heads/main/tg_report.png" height="230" />
