# Architecture

DMEAS uses a small monorepo with two independently installed packages:

- `backend/` is a TypeScript Express API. Its health route checks the API
  process and, when configured, performs a read-only `SELECT 1 AS ok` against
  the existing MySQL service using a TLS-enabled `mysql2/promise` pool.
- `frontend/` is a TypeScript Expo application built once with React Native.
  Expo web and `react-native-web` provide the browser target; Expo supports
  Android and iOS from the same application code.

The frontend's Axios client uses `EXPO_PUBLIC_API_URL` as its base URL. The
backend exposes `/api/health`, which returns API and database availability.
Database unavailability is reported as HTTP 503 rather than preventing the API
from starting.

The CI workflow installs each package separately and runs lint, build/type
checks, and tests. The backend test suite mocks the database boundary; the
private live database is never required in CI.

No DMEAS domain workflows, database schema management, migrations, seeds, or
database mutations are included in this scaffold.
