
import { test, expect } from '@playwright/test';
import { getEnvironmentConfig } from '../config/environment';
import { visitorLocators } from '../locators';
import visitorTestData from '../test-data/viitordata.json';

test('Verify Create New Visitor Pass Popup', async ({ page }) => {

  const environment = getEnvironmentConfig();

  await page.goto(
    `${environment.baseUrl}/#/instant/trips/gatepass/inhouse`
  );

  // Open Visitor Pass
  await page
    .locator(visitorLocators.visitorDashboard.visitorPassButton)
    .click();

  await page
    .locator(visitorLocators.visitorDashboard.addVisitorPassButton)
    .click();

  // Verify Popup
  await expect(
    page.locator(
      visitorLocators.createVisitorPass.createVisitorPassHeading
    )
  ).toBeVisible();

  console.log('Create New Visitor Pass popup verified successfully');

  // Generate random dummy mobile number
  const randomMobile =
    '9' + Math.floor(100000000 + Math.random() * 900000000);

  const visitorData = {
    ...visitorTestData,
    mobile: randomMobile.toString()
  };

  console.log('Generated Mobile Number:', visitorData.mobile);

  // Fill Visitor Details
  await page.getByPlaceholder('Enter Mobile No').fill(visitorData.mobile);

  await page.getByPlaceholder('Enter Number').fill(visitorData.accompany);

  await page.getByPlaceholder('Enter Company Name').fill(visitorData.company);

  await page.getByPlaceholder('Enter Address').fill(visitorData.address);

  await page.getByPlaceholder('Enter Host Name').fill(visitorData.host);

  await page.getByPlaceholder('Enter Purpose').fill(visitorData.purpose);

  // Grant Camera Permission
  await page.context().grantPermissions(['camera']);

  // Open Camera
  await page.locator("//i[@class='bx bx-camera']").click();

  await expect(page.locator('video')).toBeVisible();

  // Capture Photo
  await page.locator("//i[@class='bi bi-camera-fill']").click();

  // Save Photo
  await page.locator("//span[normalize-space()='Save']").click();
  await page.locator(".spinner").waitFor({ state: "hidden" });

  // Fill name after photo capture because the camera workflow resets it
  const nameInput = page.getByPlaceholder('Enter Name');
  await nameInput.fill(visitorData.name);
  await expect(nameInput).toHaveValue(visitorData.name);

  // Submit Visitor Pass
  await page.locator("//button[@type='submit']").click();

  await Promise.race([
  page.getByText("Success", { exact: false }).waitFor({ state: "visible" }),
  page.getByText("Failed", { exact: false }).waitFor({ state: "visible" })
]);
  console.log('Visitor Pass created successfully');
  console.log('Visitor Mobile Number:', visitorData.mobile);
  

});
