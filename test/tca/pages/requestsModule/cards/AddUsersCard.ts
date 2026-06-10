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
        css: 'form[data-testid="user-detail-form"] > div:first-of-type .ctsjv-row:nth-of-type(2) div[class*="ctsjv-col--desk"]:first-of-type label[for="txtinput"]',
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
        css: 'form[data-testid="user-detail-form"] > div:first-of-type .ctsjv-row:nth-of-type(1) div[class*="ctsjv-col--desk"]:last-of-type label[for="txtinput"]',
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
        css: 'form[data-testid="user-detail-form"] > div:first-of-type .ctsjv-row:last-of-type div[class*="ctsjv-col--desk"]:first-of-type label[for="txtinput"]',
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
        css: 'form[data-testid="user-detail-form"] > div:first-of-type .ctsjv-row:last-of-type div[class*="ctsjv-col--desk"]:last-of-type label[for="txtinput"]',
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
        css: '.ctsjv-row:last-of-type div[class*="ctsjv-col--desk"]:first-of-type .ctsjv-checkbox__label-text',
        description: 'Primary Phone Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly primaryPhoneUnconventionalLabel!: CSWebElement;

    @CSGetElement({
        css: "div[class*='ctsjv-col--desk']:first-of-type .ctsjv-checkbox span[aria-label='Unconventional phone number']",
        description: 'Primary Phone Textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly primaryPhoneUnconventionalCheckbox!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row:last-of-type div[class*="ctsjv-col--desk"]:last-of-type .ctsjv-checkbox__label-text',
        description: 'Secondary Phone Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly secondaryPhoneUnconventionalLabel!: CSWebElement;

    @CSGetElement({
        css: "div[class*='ctsjv-col--desk']:last-of-type .ctsjv-checkbox span[aria-label='Unconventional phone number']",
        description: 'Secondary Phone Textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly secondaryPhoneUnconventionalCheckbox!: CSWebElement;

    @CSGetElement({ 
        css: 'form[data-testid="user-detail-form"] > div:nth-of-type(2) .ctsjv-row:nth-of-type(1) div[class*="ctsjv-col--desk"]:first-of-type label[for="txtinput"]',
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
        css: 'form[data-testid="user-detail-form"] > div:nth-of-type(2) .ctsjv-row:nth-of-type(1) div[class*="ctsjv-col--desk"]:last-of-type label[for="txtinput"]',
        description: 'Last Name Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly usernameLabel!: CSWebElement;

    @CSGetElement({
        xpath: "//input[@data-testid='user-id-input']",
        description: 'Username Textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly usernameTextbox!: CSWebElement;

    @CSGetElement({
        xpath: "//span[contains(text(),'GENERATE USERNAME')]", // TODO Let devs know to update dataid on this button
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
        css: "div[data-testid='CTPR'] .ctsjv-toggleswitch__button",
        description: 'Access Account Activity toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessAccountActivityToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='CTID'] .ctsjv-toggleswitch__button",
        description: 'Access Account Statement toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessAccountStatementToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='VLTNA'] .ctsjv-toggleswitch__button",
        description: 'Access CLO ABL toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessCLOABLToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='EMBTMDC'] .ctsjv-toggleswitch__button",
        description: 'Access Mortgage Document Custody toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessMortgageDocumentCustodyToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='EMBTABDC'] .ctsjv-toggleswitch__button",
        description: 'Access Asset-Backed Document Custody toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessAssetBackedDocumentCustodyToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='TCTD'] .ctsjv-toggleswitch__button",
        description: 'Access Trade Entry toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessTradeSettlementToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='WIRES'] .ctsjv-toggleswitch__button",
        description: 'Access Cash Movement toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessCashMovementToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='FANA'] .ctsjv-toggleswitch__button",
        description: 'Access Future A toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessFutureAToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='FBA'] .ctsjv-toggleswitch__button",
        description: 'Access Future B toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessFutureBToggle!: CSWebElement;
    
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
    public readonly expandTradeSettlementToggle!: CSWebElement;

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
        css: ".text-dark .ctsjv-expandable--expanded input[data-testid='FindBy']",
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
        css: ".text-dark .ctsjv-expandable--expanded .remove-btn",
        description: 'Remove Item Link',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly removeItemButton!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded .ctsjv-table",
        description: 'App Access Table Root',
        waitForClickable: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly appAccessTableRoot!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded button[data-testid='select-all-button'], .text-dark .ctsjv-expandable--expanded .button-select-all, .text-dark .ctsjv-expandable--expanded button[data-testid='select-all-deals-button']",
        description: 'Add All Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly addAllButton!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div[class*='ctsjv-col--desk']:nth-of-type(2) .ctsjv-button:first-of-type",
        description: 'Add Selected Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly addSelectedButton!: CSWebElement;

    // ----------------------------------------- Elements to close out the user-----------------------------------------
    @CSGetElement({
        css: "button[data-testid='save-button']",
        description: 'Save User Button',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly saveButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//div[text()="Edit User"]',
        description: 'Edit Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly editUserButton!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-expandable--expanded .ctsjv-button:first-of-type",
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
        const root = this.page.locator((await this.appAccessTableRoot.getLocatorInfo()).selectorValue);
        const accessTable = new CTSTableUtility(root);
        accessTable.waitForPageLoad();
        accessTable.waitForPageReady();
        return accessTable;
    }

    /***
     * Clicks the generate username button and waits for the username to be generated and populated in the username textbox.
     */
    public async genereateUserName() {      
        let timeout = Number(process.env.ACTION_TIMEOUT) || 10000; 
        await this.generateUsernameButton.click();
        for(let i = 0; i < timeout; i+100){ // Polling every 100ms to check if the username has been generated and populated in the username textbox, or until the timeout is reached            
            const value = await this.usernameTextbox.getAttribute("value");
            if(value?.length! > 0){
                return value || "";
            }
        }       
        throw new Error('Username generation timed out after clicking the generate username button'); 
    }

    /***
     * Clicks the Add User button to add the user for the company.
     */
    public async clickAddUserButton(): Promise<void> {
        await this.addUserButton.last().highlight();
        await this.addUserButton.last().click();
        CSReporter.info('Add User button clicked');
        await this.addUserButton.last().waitForVisible();
    }

    /***
     * Clicks the Save button to save the added deal and waits for the button to be detached from the DOM, indicating that the save action has been processed
     */
    public async clickSaveButton(): Promise<void> {
        await this.saveButton.highlight();
        await this.saveButton.click();
        CSReporter.info('Save button clicked');
        await this.waitForPageLoad();
        await this.saveButton.waitForDetached();
    }

    private getAssignedTrustAccountRemoveButtons() {
        return this.page.locator(".text-dark .ctsjv-expandable--expanded .remove-btn");
    }

    /**
     * Reads the full row text for an already-assigned trust-account entry associated with a remove button.
     * This is used to determine which assigned trust account a given remove action would affect.
     *
     * @param removeButton The remove-button locator for an assigned trust-account row.
     * @returns The row text for the assigned trust-account entry, or an empty string if the row cannot be read.
     */
    private async getAssignedTrustAccountRowText(removeButton: any): Promise<string> {
        return removeButton
            .locator("xpath=ancestor::*[contains(@class,'ctsjv-table__row')][1]")
            .innerText()
            .catch(() => '');
    }

    private normalizeTrustAccountText(rowText: string): string {
        return rowText.replace(/\s+/g, ' ').trim();
    }

    private getTrustAccountIdentifier(rowText: string): string {
        const normalizedRowText = this.normalizeTrustAccountText(rowText);
        const accountMatch = normalizedRowText.match(/\b\d{4,}\b/);
        return accountMatch?.[0] || normalizedRowText;
    }

    private getTrustAccountSearchRows() {
        return this.page.locator(".text-dark .ctsjv-expandable--expanded .ctsjv-table .ctsjv-table__row");
    }

    /**
     * Checks whether the currently selected user already has a trust account assigned that matches the provided text.
     *
     * @param searchValue The trust-account identifier or text fragment to look for in the assigned rows.
     * @returns `true` when a matching assigned trust account is found; otherwise `false`.
     */
    private async hasAssignedTrustAccount(searchValue: string): Promise<boolean> {
        const assignedRemoveButtons = this.getAssignedTrustAccountRemoveButtons();
        const assignedCount = await assignedRemoveButtons.count();

        for (let index = 0; index < assignedCount; index++) {
            const assignedRowText = await this.getAssignedTrustAccountRowText(assignedRemoveButtons.nth(index));
            if (assignedRowText.includes(searchValue)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Adds a specific trust account to the selected user by searching for the provided identifier,
     * selecting the matching result row, and confirming the add action.
     *
     * @param searchValue The trust-account identifier or search text to add.
     */
    public async addSpecificTrustAccount(searchValue: string): Promise<void> {
        if (await this.hasAssignedTrustAccount(searchValue)) {
            CSReporter.info(`Trust account ${searchValue} is already assigned to the selected user.`);
            return;
        }

        const dropdown = new CTSDropDownUtility();

        await this.searchInputTextbox.waitForVisible();
        await this.searchInputTextbox.clear();
        await this.searchInputTextbox.fill(searchValue);
        CSReporter.info(`Searching for trust account ${searchValue}.`);

        await dropdown.selectMultiSelectOption(searchValue, this.getTrustAccountSearchRows(), 'Trust Account Access');
        CSReporter.info(`Selected one trust account row for ${searchValue}.`);

        await this.addSelectedButton.waitForVisible().catch(async () => {
            if (await this.hasAssignedTrustAccount(searchValue)) {
                CSReporter.info(`Trust account ${searchValue} is already assigned after search selection.`);
                return;
            }

            throw new Error(`Add Selected Accounts did not become visible for trust account ${searchValue}.`);
        });

        if (!(await this.addSelectedButton.isVisible().catch(() => false))) {
            return;
        }

        if (!(await this.addSelectedButton.isEnabled().catch(() => false))) {
            if (await this.hasAssignedTrustAccount(searchValue)) {
                CSReporter.info(`Trust account ${searchValue} is already assigned after search selection.`);
                return;
            }

            throw new Error(`Add Selected Accounts did not become enabled for trust account ${searchValue}.`);
        }

        await this.addSelectedButton.click();
        CSReporter.info(`Clicked Add Selected Accounts for ${searchValue}.`);
        await this.waitForPageLoad();
    }

    public async addAvailableTrustAccount(): Promise<string> {
        const searchQueries = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
        let alreadyAssignedTrustAccount: string | undefined;
        const dropdown = new CTSDropDownUtility();

        await this.searchInputTextbox.waitForVisible();

        for (const searchQuery of searchQueries) {
            await this.searchInputTextbox.clear();
            await this.searchInputTextbox.fill(searchQuery);
            CSReporter.info(`Searching for an available trust account using query ${searchQuery}.`);

            const resultRows = await dropdown.getMultiSelectOptions(this.getTrustAccountSearchRows(), 'Trust Account Access');

            for (const row of resultRows) {
                const rowText = this.normalizeTrustAccountText(await row.innerText().catch(() => ''));

                const trustAccountIdentifier = this.getTrustAccountIdentifier(rowText);

                if (await this.hasAssignedTrustAccount(trustAccountIdentifier)) {
                    alreadyAssignedTrustAccount ??= trustAccountIdentifier;
                    CSReporter.info(`Trust account ${trustAccountIdentifier} is already assigned to the selected user. Continuing to look for an unassigned trust account.`);
                    continue;
                }

                await dropdown.selectMultiSelectOptionRow(row);
                CSReporter.info(`Selected one available trust account row for ${trustAccountIdentifier}.`);

                await this.addSelectedButton.waitForVisible().catch(async () => {
                    if (await this.hasAssignedTrustAccount(trustAccountIdentifier)) {
                        CSReporter.info(`Trust account ${trustAccountIdentifier} is already assigned after search selection.`);
                        return;
                    }

                    throw new Error(`Add Selected Accounts did not become visible for an available trust account after query ${searchQuery}.`);
                });

                if (!(await this.addSelectedButton.isVisible().catch(() => false))) {
                    return trustAccountIdentifier;
                }

                if (!(await this.addSelectedButton.isEnabled().catch(() => false))) {
                    if (await this.hasAssignedTrustAccount(trustAccountIdentifier)) {
                        CSReporter.info(`Trust account ${trustAccountIdentifier} is already assigned after search selection.`);
                        return trustAccountIdentifier;
                    }

                    throw new Error(`Add Selected Accounts did not become enabled for an available trust account after query ${searchQuery}.`);
                }

                await this.addSelectedButton.click();
                CSReporter.info(`Clicked Add Selected Accounts for ${trustAccountIdentifier}.`);
                await this.waitForPageLoad();
                return trustAccountIdentifier;
            }
        }

        if (alreadyAssignedTrustAccount) {
            CSReporter.info(`No unassigned trust account was found. Reusing already assigned trust account ${alreadyAssignedTrustAccount} for the correction flow.`);
            return alreadyAssignedTrustAccount;
        }

        throw new Error('No available trust account results were found to add.');
    }

    /***
     * Clicks the remove button to remove the first trust account and waits for the button to be detached from the DOM, indicating that the remove action has been processed
     */
    public async removeFirstTrustAccount(): Promise<void> {
        await this.removeItemButton.first().highlight();
        await this.removeItemButton.first().click({ force: true });
        CSReporter.info('Remove button clicked');
        await this.waitForPageLoad();
    }

    /**
     * Removes the first assigned trust account whose row text does not contain the provided identifier.
     * This allows the flow to preserve a newly added or intentionally retained trust account while still
     * forcing a meaningful change to the assigned trust-account list.
     *
     * @param excludedText Text identifying the trust account that should not be removed.
     */
    public async removeFirstTrustAccountExcept(excludedText: string): Promise<void> {
        const removeButtons = this.getAssignedTrustAccountRemoveButtons();
        const count = await removeButtons.count();

        for (let index = 0; index < count; index++) {
            const removeButton = removeButtons.nth(index);
            const rowText = await this.getAssignedTrustAccountRowText(removeButton);

            if (!rowText.includes(excludedText)) {
                await removeButton.highlight();
                await removeButton.click({ force: true });
                CSReporter.info(`Remove button clicked for an existing trust account that does not contain ${excludedText}.`);
                await this.waitForPageLoad();
                return;
            }
        }

        await this.removeFirstTrustAccount();
    }
}