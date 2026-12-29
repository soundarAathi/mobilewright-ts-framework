import { BaseScreen } from '../core/BaseScreen';
import { mobileConfig } from '../config/env';

export class LoginScreen extends BaseScreen {
  async login(username: string, password: string): Promise<void> {
    await this.enterText(mobileConfig.usernameId, username);
    await this.enterText(mobileConfig.passwordId, password);
    await this.tap(mobileConfig.loginButtonId);
  }

  async isLoginScreenDisplayed(): Promise<boolean> {
    const username = await $(`~${mobileConfig.usernameId}`);
    return username.isDisplayed();
  }
}
