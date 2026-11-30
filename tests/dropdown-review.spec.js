import { test, expect } from '#framework/ui/fixtures/browser.fixture.js';
import MainPage from './pages/MainPage.js';
import DropdownPage from './pages/DropdownPage.js';

test.describe('Dropdown options are selectable', () => {
  
  let DropdownElement;

  test.beforeEach(async({customBrowser: browser}) => {
    const mainpage = new MainPage(browser.page, 'Main Page');
    await mainpage.clickNavigationLink('Dropdown', true);
    DropdownElement = new DropdownPage(browser.page, 'Dropdown Page');

    await DropdownElement.waitForPageToLoad();
  });

  test('Dropdown default position', async () => {
    expect(await DropdownElement.checkDropdownSelection()).toBe('');
  });

  test('Dropdown position 1', async () => {
    await DropdownElement.changeSelection('Option 1');
    expect(await DropdownElement.checkDropdownSelection()).toBe('1');
  });

  test('Dropdown position 2', async () => {
    await DropdownElement.changeSelection('Option 2');
    expect(await DropdownElement.checkDropdownSelection()).toBe('2');
  });

});