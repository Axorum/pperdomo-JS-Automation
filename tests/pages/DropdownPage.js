import BasePage from '#framework/ui/page/BasePage.js';
import { Dropdown, Label} from '#framework/ui/elements/index.js';

export default class DropdownPage extends BasePage {
  constructor(page){
    super(new Label(page.getByRole('heading',{name: 'Dropdown', level: 3}), 'Dropdown Page'));
    this.dropdown = new Dropdown(page.locator('#dropdown'), 'Dropdown');
  };

  async checkDropdownSelection() {
    return await this.dropdown.locator.inputValue();
  };

  async changeSelection(option) {
    await this.dropdown.selectOption(option);
  };
}