import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  private readonly temperature: Locator;
  private readonly buyMoisturizers: Locator;
  private readonly buySunscreens: Locator;

  constructor(page: Page) {
    this.page = page;
    this.temperature = page.locator('#temperature');
    this.buyMoisturizers = page.getByRole('button', { name: 'Buy moisturizers' });
    this.buySunscreens = page.getByRole('button', { name: 'Buy sunscreens' });
  }

  async open() {
    await this.page.goto('/');
  }

  async getTemperatureText() {
    return await this.temperature.textContent();
  }

  async clickBuyMoisturizers() {
    await this.buyMoisturizers.click();
  }

  async clickBuySunscreens() {
    await this.buySunscreens.click();
  }
}