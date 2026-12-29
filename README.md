# Mobilewright TypeScript Framework

TypeScript starter for mobile automation with Mobilewright and a maintainable Page Object Model structure.

## Suggested structure
```text
src/
  config/
  drivers/
  pages/
  tests/
  utils/
```

## Setup
Use the Node.js version and installation instructions supported by the Mobilewright release selected for this project. Keep device configuration in environment-specific settings and do not commit secrets.

## Framework principles
- Encapsulate screen locators and actions in page/screen objects.
- Keep test intent separate from interaction details.
- Centralize device lifecycle and configuration.
- Capture logs and screenshots on failures.

Add the exact Mobilewright package and supported device setup to the project before running tests.