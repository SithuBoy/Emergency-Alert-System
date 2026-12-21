# Setup guide

## Prerequisites

Install Node.js LTS and npm. For mobile testing, install Expo Go or configure a
local Android/iOS simulator. Database connectivity is optional for local API
development and requires your team's VPN and approved credentials.

## Install

From the repository root, install each package:

```sh
cd backend
npm install
cd ../frontend
npm install
```

## Configure and run the backend

Copy `backend/.env.example` to `backend/.env`. Keep the copied file on your
machine and fill in database credentials only through your team's approved
process. Do not share or commit it. The API defaults to port 5000.

```sh
cd backend
npm run dev
```

The health endpoint is `http://localhost:5000/api/health`. Its database status
will be unavailable until valid database settings and VPN access are present.

## Run the frontend

For browser development:

```sh
cd frontend
npm run web
```

For Expo Go or a simulator:

```sh
cd frontend
npm start
```

The default API URL is `http://localhost:5000/api`, which is suitable for the
web app on the same computer. A physical phone needs a LAN-reachable address
for the development computer. Copy `frontend/.env.example` to
`frontend/.env`, set `EXPO_PUBLIC_API_URL` to that address, then restart Expo.
Do not use `localhost` in the phone's URL: it points back to the phone itself.

## Optional live database check

Only run this when you have been granted VPN/database access and have populated
`backend/.env`:

```sh
cd backend
npm run test:db-live
```

The script issues exactly `SELECT 1 AS ok` and closes its pool. It does not
create, alter, seed, or otherwise write database data or schema.
