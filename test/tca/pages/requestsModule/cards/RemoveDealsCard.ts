import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSDropDownUtility } from '../../utilities/CTS_DropDownUtility';

@CSPage('tca-remove-deals-card')
export class RemoveDealsCard extends CSBasePage {

    @CSGetElement({ 
        css: ".ctsjv-checkbox__inner-container",
        description: 'Removing Deals from a Company',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly removeDealCheckbox!: CSWebElement;

     @CSGetElement({
        xpath: "//button[@data-testid='remove-deals-button']",
        description: 'Remove Deals Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly saveRemovedDeals!: CSWebElement;

   
    
    protected initializeElements(): void {
        CSReporter.debug('Remove Deals Card elements initialized');
    }

 /***
     * Clicks the Remove Deal checkbox to remove the deal specified in the input field from the list of deals for the company.
     */
    public async clickRemoveDealCheckbox(): Promise<void> {
        await this.removeDealCheckbox.nth(0).highlight();// UNABLE to check the checkbox using the CSWebElement reference, using page locator as workaround
        await this.removeDealCheckbox.nth(0).click();
        CSReporter.info('Remove Deal checkbox clicked');
    }

    /***
     * Clicks the Remove Deal checkbox to remove the deal specified in the input field from the list of deals for the company.
     */
    public async clickRemoveSecondDealCheckbox(): Promise<void> {
        await this.removeDealCheckbox.nth(1).highlight();
        await this.removeDealCheckbox.nth(1).click();
        CSReporter.info('Remove Second Deal checkbox clicked');
    }

    /***
     * Clicks the Save button to save the removed deal and waits for the button to be detached from the DOM, indicating that the save action has been processed
     */
    public async clickSaveButton(): Promise<void> {
        await this.saveRemovedDeals.highlight();
        await this.saveRemovedDeals.click();
        CSReporter.info('Save button clicked');
        await this.waitForPageLoad();
    }
    
}