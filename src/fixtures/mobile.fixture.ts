import { LoginScreen } from '../screens/LoginScreen';
import { HomeScreen } from '../screens/HomeScreen';

export interface MobileScreens {
  loginScreen: LoginScreen;
  homeScreen: HomeScreen;
}

/**
 * Creates screen objects for the current WebdriverIO session.
 * Mobilewright users can replace this factory with their project-specific
 * device/session fixture while retaining the screen classes.
 */
export function createMobileScreens(): MobileScreens {
  return {
    loginScreen: new LoginScreen(),
    homeScreen: new HomeScreen()
  };
}
