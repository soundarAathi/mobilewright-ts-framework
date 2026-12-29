import 'dotenv/config';

function required(name: string, fallback?: string): string {
  const value = process.env[name] || fallback;
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

export const mobileConfig = {
  platformName: process.env.PLATFORM_NAME || 'Android',
  automationName: process.env.AUTOMATION_NAME || 'UiAutomator2',
  deviceName: process.env.DEVICE_NAME || 'Android Emulator',
  appiumHost: process.env.APPIUM_HOST || '127.0.0.1',
  appiumPort: Number(process.env.APPIUM_PORT || 4723),
  usernameId: process.env.LOGIN_USERNAME_ID || 'username',
  passwordId: process.env.LOGIN_PASSWORD_ID || 'password',
  loginButtonId: process.env.LOGIN_SUBMIT_ID || 'login',
  homeTitleId: process.env.HOME_TITLE_ID || 'home_title'
};

export const testUser = {
  username: process.env.TEST_USERNAME || 'demo-user',
  password: process.env.TEST_PASSWORD || 'demo-password'
};
