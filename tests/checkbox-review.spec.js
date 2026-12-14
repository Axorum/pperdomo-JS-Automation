import { test, expect } from '#framework/ui/fixtures/browser.fixture.js';
import MainPage from './pages/MainPage.js';
import CheckPage from './pages/CheckPage.js';
import * as allure from 'allure-js-commons';

test.describe('Checkboxes can be toogled', () => {
  let checkPage;

  test.beforeEach(async({customBrowser: browser}) => {
    let mainPage = new MainPage(browser.page);
    await mainPage.clickNavigationLink('Checkboxes');
    checkPage = new CheckPage(browser.page);

    await checkPage.waitForPageToLoad();
  });

  test('Checkbox can be set up to true', async () => {
    await allure.severity('normal');
    await allure.feature('Checkbox Page');

    await test.step('Check that Checkbox can be disabled', async() => {
      await checkPage.EnableCheckbox(0);
      expect(await checkPage.isCheckboxEnabled(0)).toBe(true);
    });

    await test.step('Check that Checkbox can be Enabled', async() => {
      await checkPage.EnableCheckbox(1);
      expect(await checkPage.isCheckboxEnabled(1)).toBe(true);
    });
  });

  test('Checkbox can be set up to False', async () => {
    await allure.severity('normal');
    await allure.feature('Checkbox Page');

    await checkPage.DisableCheckbox(0);
    expect(await checkPage.isCheckboxEnabled(0)).toBe(false);

    await checkPage.DisableCheckbox(1);
    expect(await checkPage.isCheckboxEnabled(1)).toBe(false);
  });

});
