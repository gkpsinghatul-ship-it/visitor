import { test as setup } from '@playwright/test';
import { getEnvironmentConfig } from '../config/environment';
import { routes } from '../constants/routes';
import { LoginPage } from '../pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('Login test', async ({ page }) => {
  const environment = getEnvironmentConfig();
  const loginPage = new LoginPage(page);

  await loginPage.open(environment.baseUrl + routes.login);
  await loginPage.login();
  await loginPage.waitForSuccessfulLogin();
  await page.context().storageState({ path: authFile });
});

