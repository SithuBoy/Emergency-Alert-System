# Folder structure

```text
.
├── .github/
│   ├── workflows/ci.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── backend/
│   ├── src/
│   │   ├── config/                 # Environment and MySQL connection
│   │   ├── middlewares/            # Express error and 404 handlers
│   │   ├── modules/health/         # Health endpoint
│   │   ├── routes/                 # API route registration
│   │   ├── controllers/            # Reserved for future controllers
│   │   ├── services/               # Reserved for future services
│   │   ├── types/                  # Reserved for shared API types
│   │   └── utils/                  # Reserved for shared utilities
│   └── tests/                      # Mocked tests and explicit live check
├── docs/
│   └── assets/                     # Reserved documentation assets
└── frontend/
    ├── assets/                     # Images and icons
    ├── src/
    │   ├── components/             # Reusable UI components
    │   ├── constants/
    │   ├── hooks/
    │   ├── screens/                # Application screens
    │   ├── services/                # API client
    │   ├── types/
    │   └── utils/
    └── tests/
```

Each package has its own `package.json`, TypeScript configuration, lint and
format settings, and test configuration. Install and run scripts from the
package directory they belong to.
