import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-dropdown-utility')
export class CTSDropDownUtility extends CSBasePage {

    @CSGetElement({
        css: "body .ctsjv-balloon, .remove-deal-label > .card",
        description: 'Drop Down Selection root',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly dropdownRoot!: CSWebElement;

    private readonly dropdownOption: string = "ul[role='listbox'] li[role='option'], span[role='checkbox']";

    public rootElement: CSWebElement = this.dropdownRoot;

    protected initializeElements(): void {
        CSReporter.debug('CTS Drop Down elements initialized');
    }

    public async waitForPageReady(): Promise<void> {
        let timeout: number = Number(process.env.ACTION_TIMEOUT) || 10000;
        let length: number = -1;
        if(await this.dropdownRoot.isVisible() === false){
            await this.waitOneSecond();
            await this.dropdownRoot.waitForVisible();
            this.rootElement = this.dropdownRoot;
            CSReporter.info('Waited for the drop down to become visible');
        }
        do{ // Sometimes the drop down takes a moment to populate the options after becoming visible, so we wait in a loop until we see options or timeout occurs.
            await this.waitOneSecond();
            timeout -= 1000;
            try{length = (await this.rootElement.subLocator(this.dropdownOption).all()).length;}catch{}; // If the root fails we need to wait a second and try again.
            CSReporter.debug('Drop down options count: ' + length);
        } while((length === undefined ||length <= 0) && timeout > 0)
        CSReporter.pass('The drop down was opened and is ready for interaction');
    }

    /***
     * Selects a random option from the drop-down based on the visible text.
     */
    public async selectRandomOption(): Promise<string> {
        CSReporter.debug(`Selecting a random option`);
        const options = await this.rootElement.subLocator(this.dropdownOption).all();
        await options[0].waitFor({timeout: Number(process.env.ACTION_TIMEOUT) || 10000});
        const size = options.length; 
        CSReporter.info(`Total options available: ${size}`);
        let selection = Math.floor(Math.random() * size);
        if(selection < 1) selection = 1; // Avoid selecting the first option which is usually a placeholder.
        const button = options[selection];
        const text = await button.innerText();
        await button.click();
        CSReporter.info(`Selected option: ${text}`);
        return text.trim();
    }

    /***
     * Selects an option from the drop-down based on the visible text.
     */
    public async selectOption(optionText: string): Promise<string> {
        CSReporter.debug(`Searching for option: ${optionText}`);
        const options = await this.rootElement.subLocator(this.dropdownOption).all();
        CSReporter.debug(`Discovered a list of options: ${options.length}`);
        for (const option of options) {
            const text = await option.innerText();
            CSReporter.debug(`Comparing ${text} with ${optionText}`)
            if (text?.trim().toUpperCase().includes(optionText.toUpperCase())) {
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
        const options = await this.rootElement.subLocator(this.dropdownOption).all();
        const optionTexts: string[] = [];
        for (const option of options) {
            const text = await option.innerText();
            optionTexts.push(text?.trim() || '');
        }
        return optionTexts;
    }

}