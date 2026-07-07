import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSDropDownUtility } from '../../utilities/CTS_DropDownUtility';

@CSPage('tca-add-deals-card')
export class AddDealsCard extends CSBasePage {

    @CSGetElement({ 
        xpath: "//*[@aria-label='Collapse Add Company Deals']",
        description: 'Collapsable Section for Adding Deals to a Company',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly collapseSection!: CSWebElement;

    @CSGetElement({ 
        name: 'Deal_Key',
        description: 'Deal Key Input',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly dealKeyInput!: CSWebElement;
    
    @CSGetElement({
        css: '.request-id-font',
        description: 'Trust Account Count',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly trustAccountCount!: CSWebElement;

    @CSGetElement({
        css: '#trustAccountsContainer .list-group-item',
        description: 'Trust Account List Item',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly trustAccountListItem!: CSWebElement;

    @CSGetElement({
        xpath: "//button[@data-testid='save-deals-button']",
        description: 'Save Deals Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly saveButton!: CSWebElement;

    @CSGetElement({
        css: '.ctsjv-expandable--expanded .ctsjv-button.ctsjv-button--outline',
        description: 'Add Deal Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly addDealButton!: CSWebElement;
    
    protected initializeElements(): void {
        CSReporter.debug('Add Deals Card elements initialized');
    }

    public async waitForPageReady(){
        await this.collapseSection.waitForVisible();
        await this.page.locator(".ctsjv-expandable--expanded button").waitFor({ state: 'visible', timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
    }

    /***
     * Enters the provided Deal Key into the Deal Key input field and returns an instance of the drop-down utility for further interactions
     * @param dealKey - The Deal Key to enter
     * @returns An instance of CTSDropDownUtility for interacting with the resulting drop-down options
     */
    public async enterTextIntoDealKeyInput(dealKey: string): Promise<CTSDropDownUtility> {
        await this.dealKeyInput.pressSequentially(dealKey, {delay: 500, timeout: 30000});
        CSReporter.info(`Entered Deal Key: ${dealKey}`);
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        const dropdown = new CTSDropDownUtility();
        await dropdown.waitForPageReady();
        return dropdown;
    }

    /***
     * Clicks the Add Deal button to add the deal specified in the input field to the list of deals for the company.
     */
    public async clickAddDealButton(): Promise<void> {
        await this.addDealButton.highlight();
        await this.addDealButton.click();
        CSReporter.info('Add Deal button clicked');
    }

    /***
     * Clicks the Save button to save the added deal and waits for the button to be detached from the DOM, indicating that the save action has been processed
     */
    public async clickSaveButton(): Promise<void> {
        await this.saveButton.highlight();
        await this.saveButton.click();
        CSReporter.info('Save button clicked');
        await this.waitForPageLoad();
        await this.addDealButton.waitForVisible();
    }

    /***
     * Collects the trust accounts displayed for the selected deal and returns them as a string array
     */
    public async getTrustAccountListTexts(): Promise<string[]> {

        const locatorValue = (await this.trustAccountListItem.getLocatorInfo()).selectorValue;
        const elements = await this.page.locator(locatorValue).filter({visible: true}).all();
        const texts: string[] = [];
        for (const element of elements) {
            const txt = (await element.innerText()).trim();
            texts.push(txt);
        }
        return texts;
    }
}