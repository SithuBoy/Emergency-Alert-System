# Testing guide

## Backend

Run the backend checks from `backend/`:

```sh
npm run lint
npm run build
npm test
```

The Jest/Supertest health tests mock the database boundary and verify both a
successful read-only health check and an unavailable database response. They
do not require VPN access and never contact MySQL.

The optional `npm run test:db-live` command is separate from the test suite. It
requires VPN access and local credentials and runs only `SELECT 1 AS ok`.

## Frontend

Run the frontend checks from `frontend/`:

```sh
npm run lint
npx tsc --noEmit
npm test
```

The React Native Testing Library test renders the status screen and mocks its
API service to exercise the health-response UI without requiring a running
backend.

## Adding tests

Keep tests deterministic and isolated from external services. Mock network and
database boundaries in CI tests. Add focused tests for behavior being
introduced, and avoid using production credentials in test fixtures.
