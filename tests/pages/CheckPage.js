import BasePage from '#framework/ui/page/BasePage.js';
import { Checkbox, Label, ElementsList } from '#framework/ui/elements/index.js';

export default class CheckPage extends BasePage {
  constructor(page) {
    super(new Label(page.getByRole('heading',{ name: 'Checkboxes', level: 3 }), 'Sub Page Header'), 'Checkbox Page');
    this.checkboxes = new ElementsList(page.locator('#checkboxes').getByRole('checkbox'), 'Checkboxes', Checkbox);
  }

  async isCheckboxEnabled(position) {
    return await this.checkboxes.getByIndex(position).state.isSelected();
  }

  async EnableCheckbox(position) {
    await this.checkboxes.getByIndex(position).check();
  }

  async DisableCheckbox(position) {
    await this.checkboxes.getByIndex(position).uncheck();
  }
};
