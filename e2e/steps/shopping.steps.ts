import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { HomePage } from '../pages/homepage';

const { Given, When, Then } = createBdd();
Given('user is on the home page', async ({ page }) => {
  const homepage = new HomePage(page);
  await homepage.open();
});

When('user reads temperature and selects correct product', async ({ page }) => {
  const homepage = new HomePage(page);
  const text = await homepage.getTemperatureText();
  const temperature = parseInt(text ?? '0');
  console.log('Temperature:', temperature);

  if (temperature < 19) {
    await homepage.clickBuyMoisturizers();
  } else if (temperature > 34) {
    await homepage.clickBuySunscreens();
  }
});
Then('user should see correct product page', async ({ page }) => {
  await expect(page).toHaveURL(/moisturizer|sunscreen/);
  await expect(page.getByRole('heading', { name: /Moisturizers|Sunscreens/ })).toBeVisible();
});