import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSDropDownUtility } from '../../utilities/CTS_DropDownUtility';
import { CTSTableUtility } from '../../utilities/CTSTableUtility';

@CSPage('tca-add-users-card')
export class AddUsersCard extends CSBasePage {

    //----------------------------------------- Elements to add users to the company-----------------------------------------
    @CSGetElement({ 
        css: 'form[data-testid="user-detail-form"] [class*="header-blk"]',
        description: 'User Information header',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly userInfoHeader!: CSWebElement;

    @CSGetElement({ 
        css: 'form[data-testid="user-detail-form"] > div:first-of-type ctsjv-row:nth-of-type(1) div[class*="ctsjv-coll--desk"]:first-of-child label[for="textinput"]',
        description: 'First Name Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly firstNameLabel!: CSWebElement;

    @CSGetElement({
        xpath: "//input[@data-testid='first-name-input']",
        description: 'First Name Textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly firstNameTextbox!: CSWebElement;

    @CSGetElement({ 
        css: 'form[data-testid="user-detail-form"] > div:first-of-type ctsjv-row:nth-of-type(1) div[class*="ctsjv-coll--desk"]:last-of-child label[for="textinput"]',
        description: 'Last Name Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly lastNameLabel!: CSWebElement;

    @CSGetElement({
        xpath: "//input[@data-testid='last-name-input']",
        description: 'Last Name Textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly lastNameTextbox!: CSWebElement;

    @CSGetElement({ 
        css: 'form[data-testid="user-detail-form"] > div:first-of-type ctsjv-row:last-of-type div[class*="ctsjv-coll--desk"]:first-of-child label[for="textinput"]',
        description: 'Primary Phone Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly primaryPhoneLabel!: CSWebElement;

    @CSGetElement({
        xpath: "//input[@data-testid='primary-phone-input']",
        description: 'Primary Phone Textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly primaryPhoneTextbox!: CSWebElement;

    @CSGetElement({ 
        css: 'form[data-testid="user-detail-form"] > div:first-of-type ctsjv-row:last-of-type div[class*="ctsjv-coll--desk"]:last-of-child label[for="textinput"]',
        description: 'Secondary Phone Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly secondaryPhoneLabel!: CSWebElement;

    @CSGetElement({
        xpath: "//input[@data-testid='secondary-phone-input']",
        description: 'Secondary Phone Textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly secondaryPhoneTextbox!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row:last-of-type div[class*="ctsjv-coll--desk"]:first-of-child .ctsjv-checkbox__label-text',
        description: 'Primary Phone Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly primaryPhoneUnconventionalLabel!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-row:last-of-type > div:first-of-type div[class*='ctsjv-coll--desk']:first-of-child .ctsjv-checkbox span[aria-label='Uncoventional phone number']",
        description: 'Primary Phone Textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly primaryPhoneUnconventionalCheckbox!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row:last-of-type div[class*="ctsjv-coll--desk"]:last-of-child .ctsjv-checkbox__label-text',
        description: 'Secondary Phone Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly secondaryPhoneUnconventionalLabel!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-row:last-of-type div[class*='ctsjv-coll--desk']:last-of-child .ctsjv-checkbox span[aria-label='Uncoventional phone number']",
        description: 'Secondary Phone Textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly secondaryPhoneUnconventionalCheckbox!: CSWebElement;

    @CSGetElement({ 
        css: 'form[data-testid="user-detail-form"] > div:nth-of-type(2) ctsjv-row:nth-of-type(1) div[class*="ctsjv-coll--desk"]:first-of-child label[for="textinput"]',
        description: 'First Name Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly emailLabel!: CSWebElement;

    @CSGetElement({
        xpath: "//input[@data-testid='email-input']",
        description: 'Email Textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly emailTextbox!: CSWebElement;

    @CSGetElement({ 
        css: 'form[data-testid="user-detail-form"] > div:nth-of-type(2) ctsjv-row:nth-of-type(1) div[class*="ctsjv-coll--desk"]:last-of-child label[for="textinput"]',
        description: 'Last Name Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly usernameLabel!: CSWebElement;

    @CSGetElement({
        xpath: "//input[@data-testid='username-id-input']",
        description: 'Username Textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly usernameTextbox!: CSWebElement;

    @CSGetElement({
        xpath: "//button[@data-testid='button-select-all']",
        description: 'Generate Username Button',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly generateUsernameButton!: CSWebElement;

    @CSGetElement({ 
        css: '.tc-acounts-container [class*="header-blk"]',
        description: 'TrustConnect Access header',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly tcAccessHeader!: CSWebElement;

    @CSGetElement({ 
        css: '.mirror-user-container .ctsjv-checkbox__label-text',
        description: 'Primary Phone Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly copyExistingUsersLabel!: CSWebElement;

    @CSGetElement({
        css: ".mirror-user-container .ctsjv-checkbox",
        description: 'Primary Phone Textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly copyExistingUsersCheckbox!: CSWebElement;

    @CSGetElement({ 
        css: '.tc-acounts-container .font-application-access',
        description: 'Application Access header',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly appAccessHeader!: CSWebElement;
    
    @CSGetElement({
        css: "div[data-testid='CTPR'] .ctsjv-button--simple",
        description: 'Expand Account Activity toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandAccountActivityToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='CTID'] .ctsjv-button--simple",
        description: 'Expand Account Statement toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandAccountStatementToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='VLTNA'] .ctsjv-button--simple",
        description: 'Expand CLO ABL toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandCLOABLToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='EMBTMDC'] .ctsjv-button--simple",
        description: 'Expand Mortgage Document Custody toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandMortgageDocumentCustodyToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='EMBTABDC'] .ctsjv-button--simple",
        description: 'Expand Asset-Backed Document Custody toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandAssetBackedDocumentCustodyToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='TCTD'] .ctsjv-button--simple",
        description: 'Expand Trade Entry toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandTradeEntryToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='WIRES'] .ctsjv-button--simple",
        description: 'Expand Cash Movement toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandCashMovementToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='FANA'] .ctsjv-button--simple",
        description: 'Expand Future A toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandFutureAToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='FBA'] .ctsjv-button--simple",
        description: 'Expand Future B toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandFutureBToggle!: CSWebElement;
    
    @CSGetElement({
        css: "div[data-testid='CTPR'] .ctsjv-toggleswitch + div",
        description: 'Expand Account Activity toggle label',
        waitForClickable: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandAccountActivityToggleLabel!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='CTID'] .ctsjv-toggleswitch + div",
        description: 'Expand Account Statement toggle label',
        waitForClickable: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandAccountStatementToggleLabel!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='VLTNA'] .ctsjv-toggleswitch + div",
        description: 'Expand CLO ABL toggle label',
        waitForClickable: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandCLOABLToggleLabel!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='EMBTMDC'] .ctsjv-toggleswitch + div",
        description: 'Expand Mortgage Document Custody toggle label',
        waitForClickable: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandMortgageDocumentCustodyToggleLabel!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='EMBTABDC'] .ctsjv-toggleswitch + div",
        description: 'Expand Asset-Backed Document Custody toggle label',
        waitForClickable: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandAssetBackedDocumentCustodyToggleLabel!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='TCTD'] .ctsjv-toggleswitch + div",
        description: 'Expand Trade Entry toggle label',
        waitForClickable: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandTradeEntryToggleLabel!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='WIRES'] .ctsjv-toggleswitch + div",
        description: 'Expand Cash Movement toggle label',
        waitForClickable: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandCashMovementToggleLabel!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='FANA'] .ctsjv-toggleswitch + div",
        description: 'Expand Future A toggle label',
        waitForClickable: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandFutureAToggleLabel!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='FBA'] .ctsjv-toggleswitch + div",
        description: 'Expand Future B toggle Label',
        waitForClickable: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandFutureBToggleLabel!: CSWebElement;

    //------------------------------------------ Elemenets to Apply Application Access to the user-----------------------------------------
    
    @CSGetElement({
        xpath: "//button[contains(@aria-label, 'Details')]",
        description: 'Expand Details Button',
        waitForClickable: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandDetailsIcon!: CSWebElement;
    
    @CSGetElement({
        css: "input[data-testid='FindBy']",
        description: 'Search Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchInputTextbox!: CSWebElement;
    
    @CSGetElement({
        xpath: "( //span[@class='ctsjv-radio-button__label-text'])",
        description: 'Access Search Option',
        waitForClickable: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly appAccessSearchOption!: CSWebElement;
    
    @CSGetElement({
        css: ".ctsjv-expandable--expanded .remove-btn",
        description: 'Remove Item Link',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly removeItemButton!: CSWebElement;
    
    @CSGetElement({
        css: ".ctsjv-expandable--expanded .ctsjv-table",
        description: 'App Access Table Root',
        waitForClickable: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly appAccessTableRoot!: CSWebElement;
    
    @CSGetElement({
        css: ".ctsjv-expandable--expanded button[data-testid='select-all-button'], .ctsjv-expandable--expanded .button-select-all, .ctsjv-expandable--expanded button[data-testid='select-all-deals-button']",
        description: 'Add All Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly addAllButton!: CSWebElement;
    
    @CSGetElement({
        css: ".ctsjv-expandable--expanded div[class*='ctsjv-col--desk']:nth-of-type(2) .ctsjv-button:first-of-type",
        description: 'Add Selected Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly addSelectedButton!: CSWebElement;

    // ----------------------------------------- Elements to close out the user-----------------------------------------
    @CSGetElement({
        xpath: "//button[@data-testid='save-button']",
        description: 'Save User Button',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly saveButton!: CSWebElement;

    @CSGetElement({
        xpath: "//button[@data-testid='add-user-button']",
        description: 'Add User Button',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly addUserButton!: CSWebElement;
    
    protected initializeElements(): void {
        CSReporter.debug('Add Users Card elements initialized');
    }

    public async waitForPageReady(){
        await this.saveButton.waitForVisible();
    }

    /***
     * Gets the table that is available in the currently active application access.
     * 
     * returns {CTSTableUtility} An instance of the CTSTableUtility class that represents the access table, allowing for interactions such as retrieving data, clicking on headers, and navigating through pages within the table.
     */
    public async getAccessTable(): Promise<CTSTableUtility> {
        const accessTable = new CTSTableUtility(this.appAccessTableRoot);
        accessTable.waitForPageLoad();
        accessTable.waitForPageReady();
        return accessTable;
    }

    /***
     * Clicks the Add User button to add the user for the company.
     */
    public async clickAddUserButton(): Promise<void> {
        await this.addUserButton.highlight();
        await this.addUserButton.click();
        CSReporter.info('Add Deal button clicked');
        await this.firstNameLabel.waitForVisible();
    }

    /***
     * Clicks the Save button to save the added deal and waits for the button to be detached from the DOM, indicating that the save action has been processed
     */
    public async clickSaveButton(): Promise<void> {
        await this.saveButton.highlight();
        await this.saveButton.click();
        CSReporter.info('Save button clicked');
        await this.waitForPageLoad();
        await this.addUserButton.waitForVisible();
    }
}