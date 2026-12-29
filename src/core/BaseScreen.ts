export class BaseScreen {
  async waitForVisible(accessibilityId: string): Promise<void> {
    const element = await $(`~${accessibilityId}`);
    await element.waitForDisplayed({ timeout: 15000 });
  }

  async tap(accessibilityId: string): Promise<void> {
    const element = await $(`~${accessibilityId}`);
    await element.waitForDisplayed({ timeout: 15000 });
    await element.click();
  }

  async enterText(accessibilityId: string, value: string): Promise<void> {
    const element = await $(`~${accessibilityId}`);
    await element.waitForDisplayed({ timeout: 15000 });
    await element.setValue(value);
  }

  async getText(accessibilityId: string): Promise<string> {
    const element = await $(`~${accessibilityId}`);
    await element.waitForDisplayed({ timeout: 15000 });
    return element.getText();
  }
}
