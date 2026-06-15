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
    private readonly multiSelectCheckboxSelector: string = "input[type='checkbox'], [role='checkbox'], [class*='checkbox']";

    /***
     * Selects a dropdown option by preferring the row checkbox when present, otherwise clicking the option row itself.
     * @param option The locator representing the option row to select.
     * @param optionText The visible text associated with the selected option.
     * @returns The selected option text.
     */
    private async clickOption(option: any, optionText: string): Promise<string> {
        const checkbox = option.locator(this.multiSelectCheckboxSelector).first();
        const checkboxVisible = await checkbox.isVisible().catch(() => false);

        if (checkboxVisible) {
            await checkbox.click({ force: true });
        } else {
            await option.click();
        }

        CSReporter.info(`Selected option: ${optionText}`);
        return optionText;
    }

    protected initializeElements(): void {
        CSReporter.debug('CTS Drop Down elements initialized');
    }

    public async waitForPageReady(): Promise<void> {
        let timeout: number = Number(process.env.ACTION_TIMEOUT) || 10000;
        let length: number = -1;
        await this.dropdownRoot.waitForVisible();
        do{ // Sometimes the drop down takes a moment to populate the options after becoming visible, so we wait in a loop until we see options or timeout occurs.
            await this.page.waitForTimeout(100);
            timeout -= 100;
            length = (await this.dropdownRoot.subLocator(this.dropdownOption).all()).length;
            CSReporter.info('Drop down options count: ' + length);
        } while((length === undefined ||length <= 0) && timeout > 0)
        CSReporter.debug('The drop down was opened and is ready for interaction');
    }

    /***
     * Selects an option from the drop-down based on the visible text.
     */
    public async selectOption(optionText?: string, excludedOptions: string[] = []): Promise<string> {
        CSReporter.info(`Searching for option: ${optionText || 'first available option'}`);
        const options = await this.dropdownRoot.subLocator(this.dropdownOption).all();
        for (const option of options) {
            const text = (await option.innerText()).trim();
            const normalizedText = text.toUpperCase();

            if (!text) {
                continue;
            }

            if (excludedOptions.some(excluded => normalizedText === excluded.trim().toUpperCase())) {
                continue;
            }

            CSReporter.info(`Comparing ${text} with ${optionText || 'first available option'}`)
            if (!optionText || normalizedText.includes(optionText.toUpperCase())) {
                return this.clickOption(option, text);
            }
        }

        if (optionText) {
            throw new Error(`Option not found: ${optionText}`);
        }

        throw new Error('No available options were found in the dropdown.');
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

    /***
     * Returns the visible multi-select option rows from a custom option container, optionally excluding rows that contain specific text.
     * @param optionsRoot The locator containing the multi-select option rows.
     * @param excludedText Optional text used to filter out non-selectable rows.
     * @returns The matching option row locators.
     */
    public async getMultiSelectOptions(optionsRoot: any, excludedText?: string): Promise<any[]> {
        const options = await optionsRoot.all();
        const filteredOptions: any[] = [];

        for (const option of options) {
            const isVisible = await option.isVisible().catch(() => false);
            if (!isVisible) {
                continue;
            }

            const text = (await option.innerText().catch(() => '')).trim();
            if (!text || (excludedText && text.includes(excludedText))) {
                continue;
            }

            filteredOptions.push(option);
        }

        return filteredOptions;
    }

    /***
     * Selects a multi-select option row by clicking the checkbox contained in that row.
     * @param optionRow The locator representing a single selectable row.
     * @returns The visible text for the selected row.
     */
    public async selectMultiSelectOptionRow(optionRow: any): Promise<string> {
        const optionText = (await optionRow.innerText().catch(() => '')).trim();
        const checkbox = optionRow.locator(this.multiSelectCheckboxSelector).first();

        await optionRow.scrollIntoViewIfNeeded().catch(() => undefined);
        const checkboxVisible = await checkbox.isVisible().catch(() => false);

        if (checkboxVisible) {
            await checkbox.click({ force: true });
        } else {
            await optionRow.click({ force: true });
        }

        CSReporter.info(`Selected multi-select option row: ${optionText}`);

        return optionText;
    }

    /***
     * Finds a multi-select option row by visible text and clicks its checkbox.
     * @param optionText The text to match within the multi-select rows.
     * @param optionsRoot The locator containing the multi-select option rows.
     * @param excludedText Optional text used to filter out non-selectable rows.
     * @returns The visible text for the selected row.
     */
    public async selectMultiSelectOption(optionText: string, optionsRoot: any, excludedText?: string): Promise<string> {
        CSReporter.info(`Searching for multi-select option: ${optionText}`);
        const options = await this.getMultiSelectOptions(optionsRoot, excludedText);

        for (const option of options) {
            const text = (await option.innerText().catch(() => '')).trim();
            CSReporter.info(`Comparing ${text} with ${optionText}`);
            if (text.toUpperCase().includes(optionText.toUpperCase())) {
                return this.selectMultiSelectOptionRow(option);
            }
        }

        throw new Error(`Multi-select option not found: ${optionText}`);
    }

}