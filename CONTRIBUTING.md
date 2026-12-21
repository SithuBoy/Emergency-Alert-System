# Contributing

Thank you for helping build DMEAS. Keep changes focused on the agreed project
scope and do not add real credentials or perform database writes.

## Branching

- Keep the default branch stable.
- Create a short-lived branch from the default branch for each task.
- Use `feature/<short-description>`, `fix/<short-description>`, or
  `docs/<short-description>` as branch names.
- Rebase or update your branch from the default branch before opening a PR.

## Commit messages

Use the Conventional Commits format:

```text
<type>(optional-scope): <short imperative description>
```

Common types include `feat`, `fix`, `docs`, `test`, `build`, `ci`, and
`chore`. Keep each commit focused and explain important behavior changes in its
body.

## Before opening a pull request

1. Install dependencies in the package(s) you changed.
2. Run the relevant lint, type-check/build, and test commands from the root
   `README.md`.
3. Confirm that no `.env`, secrets, generated dependency folders, or unrelated
   files are included.
4. Update directly related documentation and tests.

## Pull requests

- Open a PR against the default branch and use the repository PR template.
- Describe the motivation, changes, and validation performed.
- Call out configuration changes, limitations, or follow-up work.
- Request review from the relevant maintainers and address review feedback
  before merging.

The GitHub Actions workflow runs lint, build/type-check, and tests for both
packages. Database tests in CI are mocked; do not make CI depend on the private
VPN database.
