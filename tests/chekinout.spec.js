
import { test, expect } from '@playwright/test';
import { getEnvironmentConfig } from '../config/environment';

test('Check in and Check out', async ({ page }) => {

  const environment = getEnvironmentConfig();

  // Open Visitor Gate Pass Page
  await page.goto(
    `${environment.baseUrl}/#/instant/trips/gatepass/visitorgatepass`
  );

  // Verify Visitor Pass Number heading
  await expect(
    page.locator("//th[normalize-space()='Visitor Pass Number']")
  ).toBeVisible();

  console.log('Visitor Pass Number heading verified successfully');

  // Get Visitor Pass Number from first row
  const visitorPassNumber = (
    await page
      .locator("(//td[@class='gridjs-td text-center ng-star-inserted'])[1]")
      .textContent()
  )?.trim();

  if (!visitorPassNumber) {
    throw new Error('Visitor Pass Number not found');
  }

  console.log('Visitor Pass Number:', visitorPassNumber);

  // Click Scan Visitor Pass
  await page
    .getByRole('button', { name: 'Scan Visitor Pass' })
    .click();

  // Enter Visitor Pass Number
  await page.locator('#passNo').fill(visitorPassNumber);

  // Submit Visitor Pass
  await page
    .getByRole('button', { name: 'Submit' })
    .click();

  // Wait for Visitor Pass dialog
  const dateTimeInput = page.getByRole('textbox', {
    name: 'Select Date & Time'
  });

  await expect(dateTimeInput).toBeVisible();

  // Select Date and Time
  await dateTimeInput.click();

  const today = page.locator('.flatpickr-day.today');
  await expect(today).toBeVisible();
  await today.click();

  // Check In / Check Out
  const checkInButton = page.getByRole('button', {
    name: 'Check In',
    exact: true
  });

  const checkOutButton = page.getByRole('button', {
    name: 'Check Out',
    exact: true
  });

  if (await checkInButton.isVisible()) {

    await checkInButton.click();
    console.log('Check In - Successfully');

  } else if (await checkOutButton.isVisible()) {

    await checkOutButton.click();
    console.log('Check Out - Successfully');

  } else {

    throw new Error('Neither Check In nor Check Out button is visible');

  }

});
