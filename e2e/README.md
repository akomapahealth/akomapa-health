# E2E tests

Playwright tests for the Akomapa Health site. They run against a **production build**, not `next dev`.

## Setup

```bash
npm ci
npx playwright install chromium firefox webkit
```

## Run the tests

Playwright starts `next start` itself on port 3000, so build first and leave that port free.

```bash
npm run build
npm run test:e2e
```

| Command | Use it to |
|---|---|
| `npm run test:e2e` | Run everything |
| `npx playwright test e2e/donate.spec.ts` | Run one spec |
| `npx playwright test -g "focus ring"` | Run tests by name |
| `npm run test:e2e:ui` | Explore and re-run tests in Playwright's UI |
| `npm run test:e2e:headed` | Watch the browser |
| `npm run test:e2e:debug` | Step through a test |
| `npm run test:e2e:real-media` | Check real ImageKit delivery (uses CDN bandwidth) |
| `npx playwright show-report` | Open the last HTML report |

Rebuild after changing anything under `src/`, or the tests will run against the old build.

To use another port, set `PLAYWRIGHT_TEST_BASE_URL`, for example `http://127.0.0.1:3100`.

### Match CI

Some behaviour is fixed at build time. If a test passes locally but fails in CI, build and test with the same public settings:

```bash
export NEXT_PUBLIC_GIVEBUTTER_DONATIONS_ENABLED=true
export NEXT_PUBLIC_GA_MEASUREMENT_ID=G-E2ETEST000
npm run build && npm run test:e2e
```

Without the GA ID, the Google Analytics checks in `cookie-consent.spec.ts` are skipped.

## Browsers

Chromium runs the whole suite. Firefox and WebKit run `research-carousel.spec.ts` only. See `playwright.config.ts`.

## Write a test

- Import `test` from `./media/playwright`. It serves local image fixtures instead of calling ImageKit, and starts with the cookie banner already answered. Use `test.use({ cookieConsent: "unset" })` to see the banner.
- Announcements expire. Use `freezeClockInAnnouncementWindow` from `helpers.ts` when a test needs one, or mark the campaign as dismissed when it doesn't.
- Wait for a visible state with `expect(...)`, not a fixed delay.
- Add new public pages to `pages-render.spec.ts`.

Related docs: [cookie consent](../docs/privacy/cookie-consent.md) and [ImageKit bandwidth](../docs/performance/e2e-imagekit-bandwidth.md).

## CI

Two workflows run the suite on pull requests and on pushes to `main` and `dev`:

- `.github/workflows/ci.yml` also comments a results summary on the pull request.
- `.github/workflows/e2e-tests.yml` drives the badge in the root README.

CI uses one worker and retries a failed test twice. Open the run from the [Actions tab](https://github.com/akomapahealth/akomapa-health/actions) and download the `playwright-report` or `test-results` artifact. They are kept for 3 days.

The pre-push hook runs the same suite locally.

For emails about failed runs, turn on Actions notifications in your [GitHub notification settings](https://github.com/settings/notifications).

## Troubleshooting

| Problem | Try |
|---|---|
| Port 3000 is in use | Stop the other server, or set `PLAYWRIGHT_TEST_BASE_URL` |
| "Could not find a production build" | Run `npm run build` |
| Browser executable is missing | Run `npx playwright install chromium firefox webkit` |
| Fails in CI only | Build with the CI settings above, then check the trace in the report |
