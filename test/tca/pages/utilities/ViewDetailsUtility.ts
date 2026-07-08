import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSTableUtility } from './CTSTableUtility';

@CSPage('view-details-utility')
export class ViewDetailsUtility extends CSBasePage {

    //==================================View Details Popup Universal Elements==================================

    @CSGetElement({
        css: '.ctsjv-panel__title',
        waitForClickable: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly viewDetailsUtilityHeader!: CSWebElement;

    @CSGetElement({
        css: '.ctsjv-panel__close-icon',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly viewDetailsCloseIcon!: CSWebElement;

    //==================================Dependent Header Elements==================================

    @CSGetElement({
        css: '.d-block .mb-2',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    public readonly summaryDetailsLabel!: CSWebElement;

    @CSGetElement({
        css: '.trustaccounts-modal-content .text-overflow-wrap',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    private readonly summaryDetailsTextList!: CSWebElement;

    @CSGetElement({
        css: '.trustaccounts-modal-content .text-overflow-wrap:last-child',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    public readonly tableTotalEntriesText!: CSWebElement;

    //==================================Root Elements==================================

    @CSGetElement({
        css: '.ctsjv-modal__content',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000
    })
    private readonly viewDetailsTableRoot!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('View Details Popup elements initialized');
    }

    public async waitForPageReady(){
        await this.viewDetailsUtilityHeader.waitForVisible();
    }
    
    /***
     * Gets the table that is available in the currently Details Popup.
     * 
     * returns {CTSTableUtility} An instance of the CTSTableUtility class that represents the table, allowing for interactions such as retrieving data, clicking on headers, and navigating through pages within the table.
     */
    public async getDetailsTable(): Promise<CTSTableUtility> {
        const root = this.page.locator((await this.viewDetailsTableRoot.getLocatorInfo()).selectorValue);
        const accessTable = new CTSTableUtility(root);
        await accessTable.waitForPageLoad();
        await accessTable.waitForPageReady();
        return accessTable;
    }

    /***
     * Returns an array containing all the labels and values found in the label headers for the View Details popup (e.g. "Trust Accounts Added: 8", etc.)
     */
    public async getDetailHeaderInfo(): Promise<string[]> { // TODO: eventually replace this with some thing a bit more specific for each card type
        const texts: string[] = [];
        if (await this.summaryDetailsTextList.first().isVisible()) {
            for (const element of await this.summaryDetailsTextList.all()) {
                const text = await element.innerText();
                texts.push(text);
            }
        }

        CSReporter.debug(`Pulled the labels and Text on View Details Popup: ${texts}`);
        return texts;
    }
}