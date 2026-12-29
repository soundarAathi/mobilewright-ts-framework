import { expect } from 'chai';
import { createMobileScreens } from '../../src/fixtures/mobile.fixture';
import { testUser } from '../../src/config/env';

describe('Mobile application login @smoke', () => {
  const { loginScreen, homeScreen } = createMobileScreens();

  it('should display the login screen on app launch', async () => {
    expect(await loginScreen.isLoginScreenDisplayed()).to.equal(true);
  });

  it('should login and display the home screen', async () => {
    await loginScreen.login(testUser.username, testUser.password);
    expect(await homeScreen.getHomeTitle()).to.equal('Home');
  });
});
