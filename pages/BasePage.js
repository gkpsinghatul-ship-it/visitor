export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async open(path = '/') {
    await this.page.goto(path);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getUrl() {
    return this.page.url();
  }

  async getTitle() {
    return this.page.title();
  }
}
