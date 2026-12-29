import { BaseScreen } from '../core/BaseScreen';
import { mobileConfig } from '../config/env';

export class HomeScreen extends BaseScreen {
  async getHomeTitle(): Promise<string> {
    return this.getText(mobileConfig.homeTitleId);
  }
}
