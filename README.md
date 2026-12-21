# Disaster Management and Emergency Alert System (DMEAS)

DMEAS is a free and open-source monorepo starter. It contains:

- A Node.js, Express, and TypeScript backend API.
- One Expo and React Native TypeScript frontend for web and mobile.
- A MySQL connection used by the API health check.
- Jest tests, linting, and a GitHub Actions CI workflow.

This repository is an environment and scaffold only. It does not yet implement
disaster-management business features. The database health check runs only
`SELECT 1 AS ok`; it does not inspect, create, or change tables or data.

## 1. Install the required tools

These instructions use Windows PowerShell.

### Node.js and npm

Download and install the current Node.js LTS release from
[nodejs.org](https://nodejs.org/). npm is installed with Node.js. The CI
workflow uses Node.js 24.

Close and reopen PowerShell after installation, then check:

```powershell
node --version
npm --version
```

Both commands should print version numbers. Use Node.js 24 LTS for the closest
match to CI.

### Git

Download and install Git for Windows from
[git-scm.com/download/win](https://git-scm.com/download/win). Close and reopen
PowerShell, then check:

```powershell
git --version
```

### Code editor and mobile tools

- Install [Visual Studio Code](https://code.visualstudio.com/).
- For testing on an Android phone, install Expo Go from Google Play.
- Android Studio is optional if you want to use an Android emulator.
- Building or running the iOS simulator requires macOS and Xcode. On Windows,
  use the web target or an Android device/emulator.

## 2. Download the project

### Recommended: clone with Git

Open PowerShell and run:

```powershell
New-Item -ItemType Directory -Force D:\Projects
Set-Location D:\Projects
git clone https://github.com/Tharidi2002/Emergency-Alert-System.git
Set-Location .\Emergency-Alert-System
```

If GitHub says you do not have permission, ask a repository owner to grant
access to your GitHub account.

To open the project in VS Code:

```powershell
code .
```

If `code` is not recognized, open VS Code and choose **File > Open Folder**,
then select `D:\Projects\Emergency-Alert-System`.

### Alternative: download a ZIP

1. Open the repository on GitHub:
   <https://github.com/Tharidi2002/Emergency-Alert-System>
2. Select **Code > Download ZIP**.
3. In File Explorer, right-click the ZIP and choose **Extract All**.
4. Open the extracted project folder in VS Code.

A ZIP download does not contain Git repository history or a remote connection.
Use the Git clone method if you need to pull updates or contribute changes.

## 3. Install project dependencies

The backend and frontend are separate npm packages. Open a terminal in the
project root and run:

```powershell
Set-Location .\backend
npm ci

Set-Location ..\frontend
npm ci
```

`npm ci` installs the exact dependency versions recorded in each
`package-lock.json`. Run it once after cloning, and again if a package lockfile
changes. Do not run these commands from the wrong package folder.

## 4. Configure local environment files

Create local environment files from the examples:

```powershell
Set-Location D:\Projects\Emergency-Alert-System
Copy-Item .\backend\.env.example .\backend\.env
Copy-Item .\frontend\.env.example .\frontend\.env
```

Open `backend/.env` in VS Code and fill in the database username and password
provided by your project administrator. The example uses the current team
connection settings: host `10.10.1.1`, port `3306`, and database `dmeas`.
The current VS Code connection screenshot has MySQL SSL switched off
(`DB_SSL=false`); keep the VPN connected when using this configuration. Follow
your database administrator's guidance if the connection's SSL policy changes.

The frontend example uses:

```text
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

That default is for a web browser on the same computer as the backend.

**Keep credentials private.** Do not paste passwords into source files,
screenshots, chat, or commits. The `.env` files are ignored by Git; commit only
the `.env.example` files, which contain placeholders.

## 5. Files shared with the team vs. local files

The root `.gitignore` prevents machine-specific or generated files from being
included as new Git changes. This includes:

- `.env` and other `.env.*` files (except `.env.example`).
- `node_modules/`, compiled `dist/` and `build/` output, and coverage reports.
- Expo cache, temporary test reports, log files, and TypeScript build cache.
- Operating system files and local editor/workspace settings.

These are project files and should remain available to teammates:

- Source code, tests, documentation, and configuration.
- `backend/.env.example` and `frontend/.env.example` with placeholders only.
- `backend/package-lock.json` and `frontend/package-lock.json`; they make
  dependency installation reproducible.
- Shared VS Code extensions recommendations, if
  `.vscode/extensions.json` exists.

Before creating a commit, review the changed-file list:

```powershell
Set-Location D:\Projects\Emergency-Alert-System
git status --short
```

Confirm that local environment files are ignored:

```powershell
git check-ignore -v backend/.env frontend/.env backend/node_modules frontend/.expo backend/dist
```

`git check-ignore` should print an ignore rule for each listed path. `.gitignore`
does not automatically untrack files that were already committed or staged;
review `git status --short` before committing and never commit real credentials.

## 6. Understand the folders

```text
.
├── .github/
│   ├── workflows/ci.yml              # Automated checks on pushes and PRs
│   └── PULL_REQUEST_TEMPLATE.md
├── backend/
│   ├── src/
│   │   ├── app.ts                    # Express app and middleware setup
│   │   ├── server.ts                 # Starts the HTTP server
│   │   ├── config/
│   │   │   ├── env.ts                # Reads and validates environment values
│   │   │   └── db.ts                 # MySQL pool and read-only ping
│   │   ├── middlewares/              # Error and not-found handlers
│   │   ├── modules/health/            # Health route, controller, and service
│   │   ├── routes/                   # API route registration
│   │   ├── controllers/              # Reserved for future controllers
│   │   ├── services/                 # Reserved for future services
│   │   ├── types/                    # Reserved for shared TypeScript types
│   │   └── utils/                    # Reserved for shared helpers
│   ├── tests/                        # Backend unit/API tests
│   ├── .env.example                  # Safe environment template
│   ├── package.json                  # Backend commands and dependencies
│   └── tsconfig.json                 # Backend TypeScript settings
├── frontend/
│   ├── App.tsx                       # Expo app entry point
│   ├── src/
│   │   ├── screens/                  # App screens
│   │   ├── services/api.ts           # Axios API client and health request
│   │   ├── components/               # Reserved for reusable UI
│   │   ├── hooks/                    # Reserved for React hooks
│   │   ├── constants/                # Reserved for shared constants
│   │   ├── types/                    # Reserved for frontend types
│   │   └── utils/                    # Reserved for frontend helpers
│   ├── tests/                        # Frontend component tests
│   ├── assets/                       # Images and icons
│   ├── .env.example                  # Frontend API URL template
│   └── package.json                  # Frontend commands and dependencies
├── docs/                             # Project guides and architecture notes
└── README.md
```

The `backend` and `frontend` each have their own dependencies and commands.
Install dependencies and run scripts from the matching folder.

## 7. Run the backend API

Open a PowerShell terminal in VS Code (**Terminal > New Terminal**) and run:

```powershell
Set-Location D:\Projects\Emergency-Alert-System\backend
npm run dev
```

Expected startup message:

```text
DMEAS API listening on port 5000
```

Keep this terminal open while using the frontend. The backend health endpoint
is:

<http://localhost:5000/api/health>

When the database connection succeeds, it returns HTTP 200 with a response
similar to:

```json
{
  "status": "ok",
  "api": "ok",
  "database": "ok"
}
```

If the API is running but cannot reach MySQL, it returns HTTP 503 with
`"status": "degraded"` and `"database": "unavailable"`. Check the VPN, local
`backend/.env` settings, and database access. The API can start without the
database, but the health check will not be healthy.

## 8. Run the frontend

Open a **second** VS Code terminal. Leave the backend terminal running.

### Run in a web browser

```powershell
Set-Location D:\Projects\Emergency-Alert-System\frontend
npm run web
```

Open the local URL printed by Expo, usually <http://localhost:8081>. The
starter screen should show:

```text
DMEAS Service Status
Backend API: ok
MySQL DB: ok
```

If the API is unavailable, the screen reports `Backend API: unavailable`.

### Run on an Android phone with Expo Go

1. Make sure your computer and phone can reach each other over the network and
   that the required VPN is active.
2. Set `EXPO_PUBLIC_API_URL` in `frontend/.env` to the computer's LAN IP, for
   example `http://192.168.1.20:5000/api`. Replace the example IP with your
   computer's actual LAN IP.
3. Restart Expo after changing `.env`:

   ```powershell
   Set-Location D:\Projects\Emergency-Alert-System\frontend
   npm start
   ```

4. Scan the displayed QR code with Expo Go.

On a phone, `localhost` means the phone itself, not your development computer.
Use the computer's reachable LAN IP instead. Allow the API port through the
computer firewall if your network policy requires it.

Other available frontend commands are `npm run android` and `npm run ios`.
Android requires an emulator or device. The iOS simulator requires macOS and
Xcode.

## 9. Run lint, build, type-check, and tests

Run commands in the package folder shown in the heading.

### Backend checks

```powershell
Set-Location D:\Projects\Emergency-Alert-System\backend
npm run lint
npm run build
npm test
```

- `npm run lint` checks backend TypeScript style and common errors.
- `npm run build` compiles TypeScript into `backend/dist/`.
- `npm test` runs Jest and Supertest tests. These tests mock the database and
  do not need VPN access.
- `npm run test:watch` keeps Jest running and reruns tests as files change.

### Frontend checks

```powershell
Set-Location D:\Projects\Emergency-Alert-System\frontend
npm run lint
npx tsc --noEmit
npm test
```

- `npm run lint` checks frontend TypeScript and React code.
- `npx tsc --noEmit` checks types without generating build files.
- `npm test` runs the React Native Testing Library tests.
- `npm run test:watch` keeps Jest running and reruns tests as files change.

### Check the live database (optional)

With the VPN connected and `backend/.env` configured, run:

```powershell
Set-Location D:\Projects\Emergency-Alert-System\backend
npm run test:db-live
```

On success, output looks like:

```text
Read-only MySQL connectivity check succeeded.
```

This command runs only `SELECT 1 AS ok` and closes the connection pool. It is
separate from `npm test`; never add live database access to routine unit tests
or CI.

### Run one test or test file

Backend example:

```powershell
Set-Location D:\Projects\Emergency-Alert-System\backend
npx jest tests/health.test.ts --runInBand
```

Frontend example:

```powershell
Set-Location D:\Projects\Emergency-Alert-System\frontend
npx jest tests/StatusScreen.test.tsx --runInBand
```

## 10. Where and how to write tests

### Backend tests

Add backend test files under `backend/tests/` with the `.test.ts` suffix.
Follow `backend/tests/health.test.ts`:

- Use Jest `describe` and `it`/`test` blocks to name behavior.
- Use Supertest to send requests to the Express `app` without opening a
  network port.
- Mock external boundaries such as the database. Unit tests should be
  repeatable and must not require VPN access.
- Test successful responses and relevant failure responses.
- Use `afterAll` for any resource teardown required by the test.

### Frontend tests

Add frontend test files under `frontend/tests/` with the `.test.tsx` suffix.
Follow `frontend/tests/StatusScreen.test.tsx`:

- Render a component with React Native Testing Library.
- Mock API calls so the test does not require a running backend or database.
- Use async queries such as `findByText` when the component updates after an
  API response.
- Check what the user sees, including relevant success and error states.

After adding a test, run the single test first, then run the full package test
command before sharing the change.

## 11. What test output looks like

Jest prints each test file and a summary. For example:

```text
PASS tests/health.test.ts
  GET /api/health
    √ reports the API and database as healthy when the read-only check succeeds
    √ reports a degraded API when the database check fails

Test Suites: 1 passed, 1 total
Tests:       2 passed, 2 total
```

The frontend test similarly prints `PASS tests/StatusScreen.test.tsx`. A
successful command exits without a failed-test summary. If you see `FAIL`,
`failed`, a TypeScript error, or an ESLint error, read the first error message,
fix the cause, and rerun the failing command.

## 12. Common problems

### `node`, `npm`, or `git` is not recognized

Install the missing tool from the links above, close and reopen PowerShell,
then rerun its `--version` check.

### Port 5000 is already in use

Stop the other development server, or choose another backend `PORT` in
`backend/.env` and update `EXPO_PUBLIC_API_URL` in `frontend/.env` to the same
port. Restart both services after changing the values.

### Frontend says the API is unavailable

Confirm the backend terminal still shows that it is listening. Open
<http://localhost:5000/api/health> directly. Check that the frontend API URL
uses the correct port. On a phone, use the computer's LAN IP instead of
`localhost`, then restart Expo.

### Database status is unavailable

Confirm the VPN is connected and that the host, port, database name, username,
and password in your local `backend/.env` match the settings supplied by the
database administrator. Do not share that file. The live test does not need
table access; it runs only `SELECT 1 AS ok`.

### Dependencies do not install

Run `npm ci` from the package that reports the error (`backend` or `frontend`).
If the problem continues, copy the error text without secrets when asking for
help.

## 13. Continuous integration and contribution

GitHub Actions runs backend and frontend lint, build/type checks, and mocked
tests on pushes and pull requests. CI does not connect to the private MySQL
database.

Read [CONTRIBUTING.md](CONTRIBUTING.md) for branch names, commit conventions,
and the pull request workflow. More project details are in:

- [Architecture](docs/architecture.md)
- [Setup guide](docs/setup-guide.md)
- [Folder structure](docs/folder-structure.md)
- [API guidelines](docs/api-guidelines.md)
- [Testing guide](docs/testing-guide.md)

## License

This starter is intended to be maintained as free and open-source software.
Choose and add a project license with the repository owners before distributing
the project.
