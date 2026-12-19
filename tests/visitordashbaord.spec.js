import { test, expect } from '@playwright/test';
import { getEnvironmentConfig } from '../config/environment';
import { visitorLocators } from '../locators';

test('Navigate to Visitor Dashboard page', async ({ page }) => {

  const environment = getEnvironmentConfig();

  await page.goto(`${environment.baseUrl}/#/instant/trips/gatepass/inhouse`);

  await expect(page).toHaveURL(
    `${environment.baseUrl}/#/instant/trips/gatepass/inhouse`
  );

  console.log("Successfully navigated to Visitor Dashboard page");
  await page
    .locator(visitorLocators.visitorDashboard.visitorPassButton)
    .click();

  await expect(
    page.locator(
      visitorLocators.visitorDashboard.addVisitorPassButton,
    )
  ).toBeVisible();

  await page
    .locator(visitorLocators.visitorDashboard.addVisitorPassButton)
    .click();

});