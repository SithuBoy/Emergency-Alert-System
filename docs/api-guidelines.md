# API guidelines

- Prefix application routes with `/api`.
- Use resource-oriented nouns for future business endpoints and standard HTTP
  methods/status codes.
- Return JSON with stable, documented response shapes.
- Validate request inputs at the API boundary before passing data to services.
- Keep controllers focused on HTTP concerns and place application logic in
  services.
- Use the central error handler for unexpected failures; do not expose stack
  traces or secrets to clients in production.
- Protect future endpoints with appropriate authentication, authorization,
  rate limits, and input validation before exposing them beyond development.
- Do not add schema or data changes as part of this scaffold. The database
  health check is intentionally limited to `SELECT 1 AS ok`.

The initial endpoint is `GET /api/health`. It reports API and database
availability; HTTP 503 indicates the API is running but its configured
database check failed.
