import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCARequestInformation } from './TCARequestInformation';
import { TCATasks } from './TCATasks';

@CSPage('tca-request-select-tasks')
export class TCASelectTasks extends CSBasePage {

    @CSGetElement({ 
        css: ".ctsjv-step--active .ctsjv-step-container__visual-inner-step",
        description: 'Active Request Information Icon',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestInformationActiveIcon!: CSWebElement;

    @CSGetElement({ 
        xpath: '//div[@data-testid="new-request"]',
        description: 'New Request Header',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.main-body .name-text',
        ]
    })
    public readonly newRequestHeader!: CSWebElement;

    @CSGetElement({ 
        xpath: '//button[@data-testid="back-button"]',
        description: 'Back Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:a[href="/requests"]',
        ]
    })
    public readonly backButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//button[@data-testid="next-button"]',
        description: 'Next Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.request-page-button button[data-testid="next-button"]',
        ]
    })
    public readonly nextButton!: CSWebElement;

    @CSGetElement({
        xpath: "//span[@aria-label='Add Company']",
        description: 'Add Company checkbox',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly addCompanyCheckbox!: CSWebElement;

    @CSGetElement({
        xpath: "//span[@aria-label='Add Deals']",
        description: 'Add Deals checkbox',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly addDealsCheckbox!: CSWebElement;

    @CSGetElement({
        xpath: "//span[@aria-label='Add Users']",
        description: 'Add Users checkbox',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly addUsersCheckbox!: CSWebElement;

    @CSGetElement({
        xpath: "//span[@aria-label='Add Documents']",
        description: 'Add Documents checkbox',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly addDocumentsCheckbox!: CSWebElement;

    @CSGetElement({
        xpath: "//span[@aria-label='Modify Users']",
        description: 'Modify Users checkbox',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly modifyUsersCheckbox!: CSWebElement;

    @CSGetElement({
        xpath: "//span[@aria-label='Modify Company']",
        description: 'Modify Company checkbox',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly modifyCompanyCheckbox!: CSWebElement;

    @CSGetElement({
        xpath: "//span[@aria-label='Disable Company']",
        description: 'Disable Company checkbox',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly disableCompanyCheckbox!: CSWebElement;

    @CSGetElement({
        xpath: "//span[@aria-label='Manage Company Approvals']",
        description: 'Manage Company Approvals checkbox',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly modifyCompanyApprovalsCheckbox!: CSWebElement;

    @CSGetElement({
        xpath: "//span[@aria-label='Remove Company Deals']",
        description: 'Remove Company Deals checkbox',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly removeCompanyDealsCheckbox!: CSWebElement;

    @CSGetElement({
        xpath: "//span[@aria-label='Disable Users']",
        description: 'Disable Users checkbox',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly disableUsersCheckbox!: CSWebElement;

    @CSGetElement({
        xpath: "//*[@data-testid='Company-key-input']",
        description: 'Search Company textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchCompanyTextbox!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin\'s Create Requests Page elements initialized');
    }

    public async waitForPageReady(){
        await this.addCompanyCheckbox.waitForVisible();
    }
    
    /***
     * Clicks on a checkbox. Reusable for easy use.
     * @param The Web Element to interact with
     */
    private async clickCheckbox(element: CSWebElement) {
        CSReporter.debug(`Clicking on the checkbox`);
        await element.waitForVisible();
        await element.click();
        CSReporter.info(element.innerText + ` checkbox clicked`);
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        if(!await this.addCompanyCheckbox.isChecked()){
            await this.searchCompanyTextbox.waitForVisible();
        }
        CSReporter.debug('Search Company textbox is visible, page is ready for next action');
    }

    /***
     * Clicks on the Add Company Checkbox
     */
    public async clickAddCompanyCheckbox(){
        await this.clickCheckbox(this.addCompanyCheckbox);
    }

    /***
     * Clicks on the Add Deals Checkbox
     */
    public async clickAddDealsCheckbox(){
        await this.clickCheckbox(this.addDealsCheckbox);
    }

    /***
     * Clicks on the Add Users Checkbox
     */
    public async clickAddUsersCheckbox(){
        await this.clickCheckbox(this.addUsersCheckbox);
    }

    /***
     * Clicks on the Add Documents Checkbox
     */
    public async clickAddDocumentsCheckbox(){
        await this.clickCheckbox(this.addDocumentsCheckbox);
    }

    /***
     * Clicks on the Modify Users Checkbox
     */
    public async clickModifyUsersCheckbox(){
        await this.clickCheckbox(this.modifyUsersCheckbox);
    }

    /***
     * Clicks on the Modify Company Checkbox
     */
    public async clickModifyCompanyCheckbox(){
        await this.clickCheckbox(this.modifyCompanyCheckbox);
    }

    /***
     * Clicks on the Disable Company Checkbox
     */
    public async clickDisableCompanyCheckbox(){
        await this.clickCheckbox(this.disableCompanyCheckbox);
    }

    /***
     * Clicks on the Modify Company Approvals Checkbox
     */
    public async clickModifyCompanyApprovalsCheckbox(){
        await this.clickCheckbox(this.modifyCompanyApprovalsCheckbox);
    }

    /***
     * Clicks on the Remove Company Deal Checkbox
     */
    public async clickRemoveCompanyDealCheckbox(){
        await this.clickCheckbox(this.removeCompanyDealsCheckbox);
    }

    /***
     * Clicks on the Disable Users Checkbox
     */
    public async clickDisableUsersCheckbox(){
        await this.clickCheckbox(this.disableUsersCheckbox);
    }    

    /*** 
     * Clicks the Next buttonand navigates to the Select Tasks page
     * 
     * @returns an instance of the TCATasks page object for further interactions on that page
     */
    public async clickNextButton(): Promise<TCATasks> {
        await this.nextButton.click();
        // Wait for potential navigation or page update after clicking Next
        const selectTasksPage = new TCATasks();
        await selectTasksPage.waitForPageLoad();
        await selectTasksPage.waitForPageReady();
        CSReporter.info('Navigated to Tasks page after clicking Next on Select Tasks page');
        return selectTasksPage;
    }

    /***
     * Clicks the Back button and navigates back to the Request Information page
     */
    public async clickBackButton(): Promise<void> {
        await this.backButton.click();
        // Wait for potential navigation or page update after clicking Back
        const requestInformationPage = new TCARequestInformation();
        await requestInformationPage.waitForPageLoad();
        await requestInformationPage.waitForPageReady();
        CSReporter.info('Navigated back to Request Information page after clicking Back on Select Tasks page');
    }
}