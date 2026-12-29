# Mobilewright TypeScript Mobile Automation Framework

A TypeScript starter project for mobile UI automation using screen-object design, environment-based device configuration and automated reporting.

> **Runtime note:** This repository currently uses Appium 2 + WebdriverIO 9 as the executable sample driver. A Mobilewright/MCP-specific driver or device fixture was not available in the connected tooling during generation, so no unverified Mobilewright APIs are fabricated. The screen classes and fixture boundary are isolated so a Mobilewright session can replace the WebdriverIO session layer.

## Technology

- TypeScript
- Appium 2
- WebdriverIO 9
- Android UiAutomator2
- Screen Object Model
- Mocha
- Allure reporting
- GitHub Actions

## Project layout

```text
├── .github/workflows/mobile-tests.yml
├── src/
│   ├── config/env.ts
│   ├── core/BaseScreen.ts
│   ├── fixtures/mobile.fixture.ts
│   └── screens/
│       ├── LoginScreen.ts
│       └── HomeScreen.ts
├── tests/specs/login.spec.ts
├── apps/                 # Put your APK here; ignored by Git
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── wdio.conf.ts
```

## Prerequisites

- Node.js 20+
- Java 17+
- Android Studio and Android SDK
- Android emulator or physical device with USB debugging enabled
- Appium 2 and UiAutomator2 driver

## Install

```bash
npm install
npx appium driver install uiautomator2
```

Copy `.env.example` to `.env`, set device details, and put your authorized test APK at `apps/sample-app.apk`. APKs are ignored by Git.

Check device connection:

```bash
adb devices
```

Start Appium:

```bash
npx appium --address 127.0.0.1 --port 4723
```

Run in another terminal:

```bash
npm test
npm run typecheck
```

## Device configuration

For a connected Android device, set values in `.env`:
- `DEVICE_NAME` and `DEVICE_UDID`
- `APP_PATH` for an APK, or `APP_PACKAGE` and `APP_ACTIVITY` for an installed app
- `APPIUM_HOST` and `APPIUM_PORT`

For a physical device, use the UDID reported by `adb devices`. Ensure the app is built for the device architecture and exposes accessible labels/content descriptions.

## Sample app contract

The sample screen objects expect Android accessibility IDs:
- Login: `username`, `password`, `login`
- Home: `home_title`

These are placeholders for a sample app. Replace them with accessibility IDs or resource IDs from your AUT. Sample credentials are placeholders; set `TEST_USERNAME` and `TEST_PASSWORD` locally or as CI secrets.

## Framework layers

- **Config:** device, Appium and accessibility-ID configuration.
- **BaseScreen:** reusable wait, tap, text-entry and text-read operations.
- **Screens:** app-specific locators and business actions.
- **Fixture:** creates screen objects and isolates the driver integration point.
- **Specs:** independent mobile test scenarios.
- **WDIO config:** session capabilities, Appium service and reporters.

## Mobilewright / MCP integration

For a Mobilewright-managed device session, adapt `wdio.conf.ts` and `src/fixtures/mobile.fixture.ts` to obtain the active device/session from the exact Mobilewright client API and version installed in your environment. Keep screen actions and test assertions separate from session bootstrap. Do not run Appium and Mobilewright against the same device session simultaneously unless the tool documentation explicitly supports it.

## Reports

Allure results are written to `allure-results/`. Generate the report using:

```bash
npm run report
```

## Security

Do not commit APKs, private device identifiers, production credentials, tokens or customer information. Use CI secrets for sensitive values.

This is a starter framework: tests require a compatible demo/test APK that exposes the documented accessibility IDs before they can pass.
