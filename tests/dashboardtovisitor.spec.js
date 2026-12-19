import { test, expect } from '@playwright/test';
import { getEnvironmentConfig } from '../config/environment';
import { visitorLocators } from '../locators';

test('Navigate to Dashboard', async ({ page }) => {

  const environment = getEnvironmentConfig();

  await page.goto(`${environment.baseUrl}/#/instant/home`);

  await expect(
    page.locator(visitorLocators.dashboard.welcomeHeading)
  ).toBeVisible();

  const trips = page.locator(visitorLocators.dashboard.tripsMenu);
  await trips.click();

  const gatePass = page.getByText(
    visitorLocators.dashboard.gatePassText,
    { exact: true },
  );

  await gatePass.first().click({ force: true });
  await gatePass.last().click({ force: true });

  await expect(
    page.locator(
      visitorLocators.dashboard.vehicleGatePassHeading,
    )
  ).toBeVisible();

 

  console.log("Navigated to Vehicle Gatepass Inhouse module");

});