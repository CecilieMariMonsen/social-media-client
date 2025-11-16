# Social Media client - Workflow Assignment

This project is part of the workflow CA.
Thw goal is to improve the quality and efficiency of an exiting web project by setting up useful development tools and automated testing.

---

## Overview

- **ESLint + Prettier + Husky** - for automatic code linting and formatting before commits.
- **Jest** - for unit testing.
- **Cypress** - for end to end (E2E) testing.

---

## Setup

Run the following commands in the terminal after cloning the repository:

```bash
npm install
```

### Running

#### Developer Mode

Start the development server with live reload:

```bash
npm start
```

This will:

- Watch SASS files and compile them to CSS
- Start a live server with CORS support
- Open the application in your browser at `http://127.0.0.1:8080`

#### Build

Compile SASS to CSS:

```bash
npm run build
```

#### Serve Only

Start the live server without watching SASS:

```bash
npm run serve
```

## Testing

### Unit Test (Jest)

```bash
npm run test-unit
```

### End-to-End Tests (Cypress)

#### Open Cypress GUI:

```bash
npm run test-e2e
```

#### Run tests in CLI:

```bash
npm test
# or
npm run test-e2e-cli
```

#### Generate test report:

```bash
npm run test-e2e-report
```

## Code Quality

### Linting

Check code for errors:

```bash
npm run lint
```

Fix linting errors automatically:

```bash
npm run lint:fix
```

### Formatting

Format code with Prettier:

```bash
npx prettier --write .
```

### Pre-commit Hooks

This project uses Husky and lint-staged to automatically lint and format code before commits.

## Features

- User authentication (register/login/logout)
- View and create posts
- User profiles
- Responsive design
- Dark mode support

## Acknowledgments

- [Noroff](https://www.noroff.no/)
- [Bootstrap](https://getbootstrap.com/)
- [Cypress](https://www.cypress.io/)
- [Jest](https://jestjs.io/)
