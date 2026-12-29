import 'dotenv/config';
import type { Options } from '@wdio/types';

export const config: Options.Testrunner = {
  runner: 'local',
  specs: ['./tests/specs/**/*.spec.ts'],
  maxInstances: 1,
  capabilities: [{
    platformName: process.env.PLATFORM_NAME || 'Android',
    'appium:automationName': process.env.AUTOMATION_NAME || 'UiAutomator2',
    'appium:deviceName': process.env.DEVICE_NAME || 'Android Emulator',
    'appium:udid': process.env.DEVICE_UDID,
    'appium:app': process.env.APP_PATH,
    'appium:appPackage': process.env.APP_PACKAGE,
    'appium:appActivity': process.env.APP_ACTIVITY,
    'appium:autoGrantPermissions': true,
    'appium:newCommandTimeout': 120
  }],
  logLevel: 'info',
  framework: 'mocha',
  reporters: ['spec', ['allure', { outputDir: 'allure-results', disableWebdriverStepsReporting: false }]],
  services: [['appium', {
    command: 'appium',
    args: { address: process.env.APPIUM_HOST || '127.0.0.1', port: Number(process.env.APPIUM_PORT || 4723) }
  }]],
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000,
    require: ['ts-node/register']
  },
  autoCompileOpts: {
    autoCompile: true,
    tsNodeOpts: { project: './tsconfig.json', transpileOnly: true }
  },
  onPrepare: () => {
    console.log('Starting mobile automation suite');
  },
  afterTest: async function (_test, _context, { error }) {
    if (error) {
      await browser.takeScreenshot();
    }
  }
};
