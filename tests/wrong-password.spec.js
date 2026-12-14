import { test, expect } from '#framework/ui/fixtures/browser.fixture.js';
import MainPage from './pages/MainPage.js';
import LoginPage from './pages/LoginPage.js';
import ConfigReader from '#framework/utils/ConfigReader.js';
import EnvProvider from '#framework/utils/EnvProvider.js';
import * as allure from 'allure-js-commons';

test.describe('Login without correct credentials', () => {
  let testData = ConfigReader.getTestData();
  let pagetest;

  test.beforeEach(async ({customBrowser: browser}) => {
    const mainpage = new MainPage(browser.page);
    await mainpage.clickNavigationLink('Form Authentication');
    pagetest = new LoginPage(browser.page);
    await pagetest.waitForPageToLoad();
  });

  test('Invalid Login for incorrect password', async () => {
    await allure.severity('Critical');
    await allure.feature('Login');

    expect(await pagetest.isPageOpened()).toBe(true);

    await pagetest.typeUsername(EnvProvider.testUser);
    await pagetest.typePassword('12345678');
    await pagetest.clickLoginButton();
    expect(await pagetest.errorCodeMessage()).toContain(testData.IncorrectPassword);
  });

  test('Invalid Login for incorrect Username', async () => {
    await allure.severity('Critical');
    await allure.feature('Login');

    expect(await pagetest.isPageOpened()).toBe(true);

    await pagetest.typeUsername('null');
    await pagetest.typePassword(EnvProvider.testPassword);
    await pagetest.clickLoginButton();
    expect(await pagetest.errorCodeMessage()).toContain(testData.IncorrectUsername);
  });
});
