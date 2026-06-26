import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-dropdown-utility')
export class CTSDropDownUtility extends CSBasePage {

    @CSGetElement({
        css: "body .ctsjv-balloon",
        description: 'Drop Down Selection root',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly dropdownRoot!: CSWebElement;

    private readonly dropdownOption: string = "ul[role='listbox'] li[role='option']";
    private readonly dropdownCheckOption: string = ".card span[role='checkbox']";

    protected initializeElements(): void {
        CSReporter.debug('CTS Drop Down elements initialized');
    }

    public async waitForPageReady(): Promise<void> {
        let timeout: number = Number(process.env.ACTION_TIMEOUT) || 10000;
        let length: number = -1;
        // await this.dropdownRoot.waitForVisible(); // TODO: Remove if we don't need
        do{ // Sometimes the drop down takes a moment to populate the options after becoming visible, so we wait in a loop until we see options or timeout occurs.
            await this.page.waitForTimeout(100);
            timeout -= 100;
            try{
                length = (await this.dropdownRoot.subLocator(this.dropdownOption).all()).length;
            }catch{
                length = (await this.page.locator(this.dropdownCheckOption).all()).length;
            }
            CSReporter.info('Drop down options count: ' + length);
        } while((length === undefined ||length <= 0) && timeout > 0)
        CSReporter.debug('The drop down was opened and is ready for interaction');
    }

    /***
     * Selects an option from the drop-down based on the visible text.
     */
    public async selectMultiSelectOption(optionText: string): Promise<string> {
        CSReporter.info(`Searching for option: ${optionText}`);
        const options = await this.page.locator(this.dropdownCheckOption).all();
        for (const option of options) {
            const text = await option.innerText(); // TODO: Might need to use the aria-label attribute
            CSReporter.info(`Comparing ${text} with ${optionText}`)
            if (text?.trim().toUpperCase().indexOf(optionText.toUpperCase()) >=0) {
                await option.click();
                CSReporter.info(`Selected option: ${optionText}`);
                return text.trim();
            }
        }
        throw new Error(`Option not found: ${optionText}`);
    }

    /***
     * Selects an option from the drop-down based on the visible text.
     */
    public async selectOption(optionText: string): Promise<string> {
        CSReporter.info(`Searching for option: ${optionText}`);
        const options = await this.dropdownRoot.subLocator(this.dropdownOption).all();
        for (const option of options) {
            const text = await option.innerText();
            CSReporter.info(`Comparing ${text} with ${optionText}`)
            if (text?.trim().toUpperCase().indexOf(optionText.toUpperCase()) >=0) {
                await option.click();
                CSReporter.info(`Selected option: ${optionText}`);
                return text.trim();
            }
        }
        throw new Error(`Option not found: ${optionText}`);
    }

    /***
     * Retrieves the list of all available options in the drop-down.
     */
    public async getListOfOptions(): Promise<string[]> {
        const options = await this.page.locator(this.dropdownOption).all();
        const optionTexts: string[] = [];
        for (const option of options) {
            const text = await option.innerText();
            optionTexts.push(text?.trim() || '');
        }
        return optionTexts;
    }

}