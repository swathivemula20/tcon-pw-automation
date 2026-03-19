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

    protected initializeElements(): void {
        CSReporter.debug('CTS Drop Down elements initialized');
    }

    public async waitForPageReady(): Promise<void> {
        await this.dropdownRoot.waitForVisible();
        CSReporter.debug('The drop down was opened and is ready for interaction');
    }

    /***
     * Selects an option from the drop-down based on the visible text.
     */
    public async selectOption(optionText: string): Promise<void> {
        const options = await this.page.locator(this.dropdownOption).all();
        for (const option of options) {
            const text = await option.innerText();
            CSReporter.debug(`Comparing ${text} with ${optionText}`)
            if (text?.trim().indexOf(optionText.toUpperCase()) >=0) {
                await option.click();
                CSReporter.info(`Selected option: ${optionText}`);
                return;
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