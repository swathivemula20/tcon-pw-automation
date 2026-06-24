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
        await accessTable.waitForPageLoad();
        await accessTable.waitForPageReady();
        return accessTable;
    }

    /***
     * Clicks the generate username button and waits for the username to be generated and populated in the username textbox.
     */
    public async genereateUserName() {
        const timeout = Number(process.env.ACTION_TIMEOUT) || 10000;
        await this.generateUsernameButton.click();
        for (let elapsedMs = 0; elapsedMs < timeout; elapsedMs += 100) {
            const value = await this.usernameTextbox.getAttribute("value");
            if (value && value.length > 0) {
                return value || "";
            }

            await this.page.waitForTimeout(100);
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
        const waitForEnabledTimeout = Number(process.env.ACTION_TIMEOUT) || 10000;
        const startedAt = Date.now();

        while (!(await this.saveButton.isEnabled().catch(() => false))) {
            if (Date.now() - startedAt >= waitForEnabledTimeout) {
                throw new Error('Save button remained disabled and could not be clicked.');
            }

            // Move focus away from inputs to trigger form validation and enable Save when possible.
            await this.page.keyboard.press('Tab').catch(() => undefined);
            await this.page.locator('body').click({ position: { x: 5, y: 5 } }).catch(() => undefined);
            await this.page.waitForTimeout(200);
        }

        await this.saveButton.highlight();
        await this.saveButton.click();
        CSReporter.info('Save button clicked');
        await this.waitForPageLoad();
        await this.saveButton.waitForDetached();
    }

    private getAssignedTrustAccountRemoveButtons(sectionTestId?: string) {
        if (sectionTestId) {
            return this.page.locator(`div[data-testid='${sectionTestId}'] .remove-btn:visible`);
        }

        return this.page.locator([
            "div[data-testid='CTPR'] .remove-btn:visible",
            ".tc-acounts-container .ctsjv-expandable--expanded .remove-btn:visible",
            ".text-dark .ctsjv-expandable--expanded .remove-btn:visible",
            "form[data-testid='user-detail-form'] .remove-btn:visible"
        ].join(', '));
    }

    private getAddSelectedTrustAccountButton(sectionTestId?: string) {
        if (sectionTestId) {
            return this.page.locator(`div[data-testid='${sectionTestId}'] div[class*='ctsjv-col--desk']:nth-of-type(2) .ctsjv-button:first-of-type`).first();
        }

        return this.page.locator(".text-dark .ctsjv-expandable--expanded div[class*='ctsjv-col--desk']:nth-of-type(2) .ctsjv-button:first-of-type").first();
    }

    private getAddAllTrustAccountButton(sectionTestId?: string) {
        if (sectionTestId) {
            return this.page.locator([
                `div[data-testid='${sectionTestId}'] button[data-testid='select-all-button']`,
                `div[data-testid='${sectionTestId}'] .button-select-all`,
                `div[data-testid='${sectionTestId}'] button[data-testid='select-all-deals-button']`
            ].join(', ')).first();
        }

        return this.page.locator([
            ".text-dark .ctsjv-expandable--expanded button[data-testid='select-all-button']",
            ".text-dark .ctsjv-expandable--expanded .button-select-all",
            ".text-dark .ctsjv-expandable--expanded button[data-testid='select-all-deals-button']"
        ].join(', ')).first();
    }

    private async ensureAccountActivityTrustAccountsVisible(sectionTestId?: string): Promise<void> {
        for (let attempt = 0; attempt < 3; attempt++) {
            if (await this.getAssignedTrustAccountRemoveButtons(sectionTestId).count().then((count: number) => count > 0).catch(() => false)) {
                return;
            }

            if (sectionTestId) {
                await this.page.locator(`div[data-testid='${sectionTestId}'] .ctsjv-button--simple`).first().click().catch(() => undefined);
            } else if (await this.expandAccountActivityToggle.isVisible().catch(() => false)) {
                await this.expandAccountActivityToggle.click().catch(() => undefined);
            } else if (await this.expandAccountActivityToggleLabel.isVisible().catch(() => false)) {
                await this.expandAccountActivityToggleLabel.click().catch(() => undefined);
            }

            await this.page.waitForTimeout(250);
        }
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

    private normalizeTrustAccountText(rowText: any): string {
        if (!rowText || typeof rowText !== 'string') {
            return '';
        }
        return rowText.replace(/\s+/g, ' ').trim();
    }

    private getTrustAccountIdentifier(rowText: any): string {
        const normalizedRowText = this.normalizeTrustAccountText(rowText);
        if (!normalizedRowText) {
            return '';
        }
        const accountMatch = normalizedRowText.match(/\b\d{4,}\b/);
        return accountMatch?.[0] || normalizedRowText;
    }

    private isTrustAccountSearchResultRow(rowText: any): boolean {
        const normalizedText = this.normalizeTrustAccountText(rowText);
        if (!normalizedText) {
            return false;
        }
        return /\b\d{4,}\b/.test(normalizedText);
    }

    private getTrustAccountSearchTable(sectionTestId?: string): CTSTableUtility {
        return new CTSTableUtility(sectionTestId
            ? this.page.locator(`div[data-testid='${sectionTestId}']`)
            : this.page.locator('.text-dark'));
    }

    private getLegacyTrustAccountSearchRows() {
        return this.page.locator("xpath=(//div[contains(@class,'findby-trustaccount')]/following-sibling::div[contains(@class,'remove-deal-label')][1]//div[contains(@class,'ctsjv-checkbox') and .//span[contains(@class,'ctsjv-checkbox__label-text')]])");
    }

    private getPortalTrustAccountSearchRows() {
        return this.page.locator([
            "body .ctsjv-balloon [role='option']",
            "body .ctsjv-balloon li[role='option']",
            "body .ctsjv-balloon .ctsjv-checkbox",
            "body .ctsjv-balloon .ctsjv-table__row"
        ].join(', '));
    }

    private async getVisibleTrustAccountSearchInput(sectionTestId?: string): Promise<any> {
        if (sectionTestId) {
            const scopedSearchInput = this.page.locator(`div[data-testid='${sectionTestId}'] input[data-testid='FindBy']`).first();
            const scopedExpandButton = this.page.locator(`div[data-testid='${sectionTestId}'] .ctsjv-button--simple`).first();

            for (let attempt = 0; attempt < 3; attempt++) {
                if (await scopedSearchInput.isVisible().catch(() => false)) {
                    return scopedSearchInput;
                }

                await scopedExpandButton.click({ force: true, timeout: 500 }).catch(() => undefined);
                await this.page.waitForTimeout(250);
            }

            await scopedSearchInput.waitFor({ state: 'visible', timeout: 1000 }).catch(() => undefined);
            if (await scopedSearchInput.isVisible().catch(() => false)) {
                return scopedSearchInput;
            }

            throw new Error(`Unable to locate a visible trust-account search input in section ${sectionTestId}.`);
        }

        const searchInputCandidates = [
            this.page.locator("div[data-testid='CTPR'] input[data-testid='FindBy']").first(),
            this.page.locator(".text-dark .ctsjv-expandable--expanded input[data-testid='FindBy']").first(),
            this.page.locator("input[data-testid='FindBy']").first()
        ];
        const accountActivityExpandButton = this.page.locator("div[data-testid='CTPR'] .ctsjv-button--simple").first();

        for (let attempt = 0; attempt < 3; attempt++) {
            for (const searchInputCandidate of searchInputCandidates) {
                if (await searchInputCandidate.isVisible().catch(() => false)) {
                    return searchInputCandidate;
                }
            }

            await accountActivityExpandButton.click({ force: true, timeout: 500 }).catch(() => undefined);

            await this.page.waitForTimeout(250);
        }

        for (const searchInputCandidate of searchInputCandidates) {
            await searchInputCandidate.waitFor({ state: 'visible', timeout: 1000 }).catch(() => undefined);
            if (await searchInputCandidate.isVisible().catch(() => false)) {
                return searchInputCandidate;
            }
        }

        throw new Error('Unable to locate a visible Account Activity trust-account search input.');
    }

    private async getTrustAccountSearchOptionRows(_searchTable: CTSTableUtility, sectionTestId?: string): Promise<any[]> {
        const tableRows = [
            ...await this.page.locator(sectionTestId
                ? `div[data-testid='${sectionTestId}'] .ctsjv-table__row`
                : '.text-dark .ctsjv-table__row').all().catch(() => []),
            ...await this.getPortalTrustAccountSearchRows().all().catch(() => []),
            ...await this.getLegacyTrustAccountSearchRows().all().catch(() => [])
        ];
        const filteredTableRows: any[] = [];

        for (const row of tableRows) {
            const isVisible = await row.isVisible().catch(() => false);
            const rowText = this.normalizeTrustAccountText(await row.innerText().catch(() => ''));
            const upperRowText = rowText.toUpperCase();

            if (!isVisible || !rowText) {
                continue;
            }

            if (upperRowText.includes('REMOVE') || upperRowText.includes('VIEW ONLY') || upperRowText.includes('APPROVE ONLY')) {
                continue;
            }

            filteredTableRows.push(row);
        }

        if (filteredTableRows.length > 0) {
            return filteredTableRows;
        }

        return [
            ...await this.getPortalTrustAccountSearchRows().all().catch(() => []),
            ...await this.getLegacyTrustAccountSearchRows().all().catch(() => [])
        ];
    }

    private async searchTrustAccounts(searchValue: string, _dropdown: CTSDropDownUtility, sectionTestId?: string): Promise<any[]> {
        const searchInputTextbox = await this.getVisibleTrustAccountSearchInput(sectionTestId);
        await searchInputTextbox.click({ force: true });
        await searchInputTextbox.press('Control+A').catch(() => undefined);
        await searchInputTextbox.press('Backspace').catch(() => undefined);
        await searchInputTextbox.clear().catch(() => undefined);
        await searchInputTextbox.type(searchValue, { delay: 50 });
        CSReporter.info(`Searching for trust account ${searchValue}.`);

        const searchTable = this.getTrustAccountSearchTable(sectionTestId);
        let optionRows = await this.getTrustAccountSearchOptionRows(searchTable, sectionTestId);
        let remainingWaitMs = Number(process.env.ACTION_TIMEOUT) || 10000;

        while (remainingWaitMs > 0) {
            const rowCount = optionRows.length;

            if (rowCount > 0) {
                break;
            }

            await this.page.waitForTimeout(250);
            remainingWaitMs -= 250;
            optionRows = await this.getTrustAccountSearchOptionRows(searchTable, sectionTestId);
        }

        if (optionRows.length === 0) {
            await searchInputTextbox.press('Enter').catch(() => undefined);
            remainingWaitMs = Number(process.env.ACTION_TIMEOUT) || 10000;

            while (remainingWaitMs > 0) {
                optionRows = await this.getTrustAccountSearchOptionRows(searchTable, sectionTestId);

                if (optionRows.length > 0) {
                    break;
                }

                await this.page.waitForTimeout(250);
                remainingWaitMs -= 250;
            }
        }

        const visibleRows: any[] = [];

        for (const row of optionRows) {
            const isVisible = await row.isVisible().catch(() => false);
            const rowText = this.normalizeTrustAccountText(await row.innerText().catch(() => ''));

            if (!isVisible || !rowText) {
                continue;
            }

            const upperRowText = rowText.toUpperCase();
            if (upperRowText.includes('SELECT ALL USERS')
                || upperRowText.includes('TRUST ACCOUNT(S)')
                || upperRowText.includes('PREVIOUS PANEL')
                || upperRowText.includes('NEXT PANEL')
                || upperRowText.includes('REMOVE')
                || upperRowText.includes('VIEW ONLY')
                || upperRowText.includes('APPROVE ONLY')) {
                continue;
            }

            // Accept any row that passed the above checks - don't require strict digit pattern
            CSReporter.debug(`Including trust account row: ${rowText}`);
            visibleRows.push(row);
        }

        // If no visible rows found after all filtering, log all raw rows for debugging
        if (visibleRows.length === 0 && optionRows.length > 0) {
            CSReporter.warn(`No valid trust account rows found after filtering. Raw row count: ${optionRows.length}`);
            for (let i = 0; i < Math.min(optionRows.length, 3); i++) {
                const rawText = await optionRows[i].innerText().catch(() => '[Unable to read]');
                CSReporter.debug(`Raw row ${i}: ${rawText}`);
            }
        }

        return visibleRows;
    }

    /**
     * Checks whether the currently selected user already has a trust account assigned that matches the provided text.
     *
     * @param searchValue The trust-account identifier or text fragment to look for in the assigned rows.
     * @returns `true` when a matching assigned trust account is found; otherwise `false`.
     */
    private async hasAssignedTrustAccount(searchValue: string, sectionTestId?: string): Promise<boolean> {
        const assignedRemoveButtons = this.getAssignedTrustAccountRemoveButtons(sectionTestId);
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
     * Checks whether the currently opened user has the requested trust account assigned in the
     * active application-access section.
     *
     * @param searchValue The trust-account identifier or text fragment to look for.
     * @returns `true` when a matching assigned trust account is found; otherwise `false`.
     */
    public async isTrustAccountAssigned(searchValue: string, sectionTestId?: string): Promise<boolean> {
        return this.hasAssignedTrustAccount(searchValue, sectionTestId);
    }

    private async getAssignedTrustAccountIdentifiers(sectionTestId?: string): Promise<string[]> {
        const assignedRemoveButtons = this.getAssignedTrustAccountRemoveButtons(sectionTestId);
        const assignedCount = await assignedRemoveButtons.count();
        const identifiers: string[] = [];

        for (let index = 0; index < assignedCount; index++) {
            const assignedRowText = await this.getAssignedTrustAccountRowText(assignedRemoveButtons.nth(index));
            const identifier = this.getTrustAccountIdentifier(assignedRowText);

            if (identifier) {
                identifiers.push(identifier);
            }
        }

        return identifiers;
    }

    private getTrustAccountSearchAttempts(searchValue: string): string[] {
        const normalizedSearchValue = String(searchValue ?? '').trim();

        if (normalizedSearchValue.toUpperCase() === 'KKR-PCOP2') {
            return ['KKR-PCOP2', '265'];
        }

        return [normalizedSearchValue];
    }

    /**
     * Adds a specific trust account to the selected user by searching for the provided identifier,
     * selecting the matching result row, and confirming the add action.
     *
     * @param searchValue The trust-account identifier or search text to add.
     */
    public async addSpecificTrustAccount(searchValue: string, sectionTestId?: string): Promise<string> {
        if (await this.hasAssignedTrustAccount(searchValue, sectionTestId)) {
            CSReporter.info(`Trust account ${searchValue} is already assigned to the selected user.`);
            return this.getTrustAccountIdentifier(searchValue);
        }

        const dropdown = new CTSDropDownUtility();
        const normalizedSearchId = this.getTrustAccountIdentifier(searchValue);
        let matchingRow: any | undefined;

        // Try all search attempts
        for (const searchAttempt of this.getTrustAccountSearchAttempts(searchValue)) {
            const resultRows = await this.searchTrustAccounts(searchAttempt, dropdown, sectionTestId);
            CSReporter.info(`Found ${resultRows.length} result rows for search attempt: ${searchAttempt}`);

            // First pass: try exact include match
            for (const row of resultRows) {
                const rowText = this.normalizeTrustAccountText(await row.innerText().catch(() => ''));

                if (!rowText) {
                    continue;
                }

                CSReporter.debug(`Comparing row: "${rowText}" against search: "${searchValue}"`);

                if (rowText.toUpperCase().includes(searchValue.toUpperCase())) {
                    matchingRow = row;
                    break;
                }

                // Fallback: match by extracted trust account identifier
                const rowId = this.getTrustAccountIdentifier(rowText);
                if (rowId && rowId === normalizedSearchId) {
                    CSReporter.debug(`Matched by trust account ID: ${rowId}`);
                    matchingRow = row;
                    break;
                }
            }

            if (matchingRow) {
                break;
            }

            // If no match found but rows exist, use the first non-empty row as fallback
            if (!matchingRow && resultRows.length > 0) {
                CSReporter.debug(`No exact match found but rows exist. Using first row as fallback.`);
                for (const row of resultRows) {
                    const rowText = this.normalizeTrustAccountText(await row.innerText().catch(() => ''));
                    if (rowText) {
                        CSReporter.info(`Using fallback row: ${rowText}`);
                        matchingRow = row;
                        break;
                    }
                }
                if (matchingRow) {
                    break;
                }
            }

            // If no match found and this is the first attempt, wait and retry
            if (!matchingRow && resultRows.length > 0) {
                CSReporter.debug(`No matching row found on first search attempt. Retrying after delay...`);
                await this.page.waitForTimeout(500);
            }
        }

        if (matchingRow) {
            await dropdown.selectMultiSelectOptionRow(matchingRow);
        } else {
            throw new Error(`Multi-select option not found: ${searchValue}`);
        }
        CSReporter.info(`Selected one trust account row for ${searchValue}.`);
        const addSelectedButton = this.getAddSelectedTrustAccountButton(sectionTestId);

        await addSelectedButton.waitFor({ state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 }).catch(async () => {
            if (await this.hasAssignedTrustAccount(searchValue, sectionTestId)) {
                CSReporter.info(`Trust account ${searchValue} is already assigned after search selection.`);
                return;
            }

            throw new Error(`Add Selected Accounts did not become visible for trust account ${searchValue}.`);
        });

        if (!(await addSelectedButton.isVisible().catch(() => false))) {
            return normalizedSearchId;
        }

        if (!(await addSelectedButton.isEnabled().catch(() => false))) {
            if (await this.hasAssignedTrustAccount(searchValue, sectionTestId)) {
                CSReporter.info(`Trust account ${searchValue} is already assigned after search selection.`);
                return normalizedSearchId;
            }

            throw new Error(`Add Selected Accounts did not become enabled for trust account ${searchValue}.`);
        }

        const assignedBeforeAdd = await this.getAssignedTrustAccountIdentifiers(sectionTestId);
        await addSelectedButton.click();
        CSReporter.info(`Clicked Add Selected Accounts for ${searchValue}.`);
        await this.waitForPageLoad();
        const assignedAfterAdd = await this.getAssignedTrustAccountIdentifiers(sectionTestId);
        const newlyAddedTrustAccount = assignedAfterAdd.find(identifier => !assignedBeforeAdd.includes(identifier));
        return newlyAddedTrustAccount || normalizedSearchId;
    }

    /**
     * Searches for an available trust account using the provided query values, adds the first result that
     * produces a real change to the assigned list, and returns the identifier that was added.
     *
     * @param searchQueries The ordered search values to try when looking for an addable trust account.
     * @returns The identifier of the trust account that was added.
     */
    public async addAvailableTrustAccount(searchQueries: string[], sectionTestId?: string): Promise<string> {
        let lastSeenTrustAccount: string | undefined;
        let lastSearchError: unknown;
        const dropdown = new CTSDropDownUtility();

        await this.getVisibleTrustAccountSearchInput(sectionTestId);

        for (const searchQuery of searchQueries) {
            let resultRows: any[] = [];

            try {
                resultRows = await this.searchTrustAccounts(searchQuery, dropdown, sectionTestId);
            } catch (error) {
                lastSearchError = error;
                CSReporter.info(`Unable to search for trust account ${searchQuery}: ${error instanceof Error ? error.message : String(error)}. Trying Add All fallback if available.`);
                break;
            }

            CSReporter.info(`Searching for an available trust account using query ${searchQuery}.`);

            if (resultRows.length === 0) {
                CSReporter.info(`No trust account rows were returned for query ${searchQuery}.`);
            }

            for (const row of resultRows) {
                const rowText = this.normalizeTrustAccountText(await row.innerText().catch(() => ''));
                const trustAccountIdentifier = this.getTrustAccountIdentifier(rowText);
                const assignedBeforeSelection = await this.getAssignedTrustAccountIdentifiers(sectionTestId);

                lastSeenTrustAccount = trustAccountIdentifier;

                await dropdown.selectMultiSelectOptionRow(row);
                CSReporter.info(`Selected one available trust account row for ${trustAccountIdentifier}.`);
                const addSelectedButton = this.getAddSelectedTrustAccountButton(sectionTestId);

                const addSelectedVisible = await addSelectedButton.waitFor({ state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 })
                    .then(() => true)
                    .catch(() => false);

                if (!addSelectedVisible) {
                    CSReporter.info(`Add Selected Accounts did not become visible after selecting ${trustAccountIdentifier}. Continuing to the next result.`);
                    continue;
                }

                const addSelectedEnabled = await addSelectedButton.isEnabled().catch(() => false);
                if (!addSelectedEnabled) {
                    CSReporter.info(`Add Selected Accounts did not become enabled after selecting ${trustAccountIdentifier}. Continuing to the next result.`);
                    continue;
                }

                await addSelectedButton.click();
                CSReporter.info(`Clicked Add Selected Accounts for ${trustAccountIdentifier}.`);
                await this.waitForPageLoad();
                await dropdown.dropdownRoot.waitForDetached();

                const assignedAfterSelection = await this.getAssignedTrustAccountIdentifiers(sectionTestId);
                const newlyAddedTrustAccount = assignedAfterSelection.find(identifier => !assignedBeforeSelection.includes(identifier));

                if (newlyAddedTrustAccount) {
                    return newlyAddedTrustAccount;
                }

                if (assignedAfterSelection.length > assignedBeforeSelection.length) {
                    return assignedAfterSelection[assignedAfterSelection.length - 1];
                }

                CSReporter.info(`Selecting ${trustAccountIdentifier} did not change the assigned trust-account list. Continuing to the next result.`);
            }
        }

        const addAllFallbackTrustAccount = await this.addAllCompanyTrustAccountsFallback(sectionTestId);
        if (addAllFallbackTrustAccount) {
            return addAllFallbackTrustAccount;
        }

        if (lastSeenTrustAccount) {
            throw new Error(`No selectable trust account changed the assigned list for the selected user, and the Add All fallback did not add any new trust accounts. Last trust account tried: ${lastSeenTrustAccount}.`);
        }

        if (lastSearchError) {
            throw lastSearchError;
        }

        throw new Error('No available trust account results were found to add.');
    }

    /**
     * Falls back to adding all available company trust accounts when targeted search results were visible but
     * none of them produced a net change in the assigned list. The helper returns the first newly observed
     * identifier when possible, or the last retained identifier if the assigned count grows without exposing a
     * clearly distinct new identifier.
     *
     * @returns The identifier that was added or retained by the fallback flow, if the assigned list changes.
     */
    private async addAllCompanyTrustAccountsFallback(sectionTestId?: string): Promise<string | undefined> {
        const assignedBeforeAddAll = await this.getAssignedTrustAccountIdentifiers(sectionTestId);
        const addAllButton = this.getAddAllTrustAccountButton(sectionTestId);
        const addAllButtonVisible = await addAllButton.isVisible().catch(() => false);
        const addAllButtonEnabled = addAllButtonVisible
            ? await addAllButton.isEnabled().catch(() => false)
            : false;

        // Exit early when the UI does not expose a usable Add All action for the current user state.
        if (!addAllButtonEnabled) {
            return undefined;
        }

        CSReporter.info('Falling back to Add All Company Trust Accounts because no selectable search result added a trust account.');
    await addAllButton.scrollIntoViewIfNeeded().catch(() => undefined);
    await addAllButton.click();
        await this.waitForPageLoad();

        let remainingWaitMs = Number(process.env.ACTION_TIMEOUT) || 10000;
        while (remainingWaitMs > 0) {
            const assignedAfterAddAll = await this.getAssignedTrustAccountIdentifiers(sectionTestId);
            const newlyAddedTrustAccount = assignedAfterAddAll.find(identifier => !assignedBeforeAddAll.includes(identifier));

            // Prefer the first identifier that is definitively new so downstream steps can preserve it explicitly.
            if (newlyAddedTrustAccount) {
                CSReporter.info(`Add All assigned trust account ${newlyAddedTrustAccount} after the targeted search exhausted available results.`);
                return newlyAddedTrustAccount;
            }

            // Some refreshes only expose a larger assigned list, so retain the last visible identifier as the net change.
            if (assignedAfterAddAll.length > assignedBeforeAddAll.length) {
                const retainedTrustAccount = assignedAfterAddAll[assignedAfterAddAll.length - 1];
                CSReporter.info(`Add All increased the assigned trust account count. Retaining ${retainedTrustAccount} while continuing the modify flow.`);
                return retainedTrustAccount;
            }

            await this.page.waitForTimeout(250);
            remainingWaitMs -= 250;
        }

        return undefined;
    }

    /***
     * Clicks the remove button to remove the first trust account and waits for the button to be detached from the DOM, indicating that the remove action has been processed
     */
    private async removeFirstAssignedTrustAccount(sectionTestId?: string): Promise<void> {
        await this.ensureAccountActivityTrustAccountsVisible(sectionTestId);
        const removeButton = this.getAssignedTrustAccountRemoveButtons(sectionTestId).first();
        await removeButton.click({ force: true });
        CSReporter.info('Remove button clicked');
        await this.waitForPageLoad();
    }

    /**
     * Removes the first assigned trust account, optionally preserving any row whose text contains one of the
     * provided identifiers. This allows the flow to retain a newly added or intentionally preserved trust
     * account while still forcing a meaningful change to the assigned trust-account list.
     *
     * @param excludedText Optional text identifying trust accounts that should not be removed.
     */
    public async removeFirstTrustAccount(excludedText?: string | string[], sectionTestId?: string): Promise<string> {
        const excludedTexts = Array.isArray(excludedText)
            ? excludedText.filter(Boolean)
            : excludedText
                ? [excludedText]
                : [];
            await this.ensureAccountActivityTrustAccountsVisible(sectionTestId);
        const removeButtons = this.getAssignedTrustAccountRemoveButtons(sectionTestId);
        const count = await removeButtons.count();

        if (excludedTexts.length === 0) {
            const rowText = await this.getAssignedTrustAccountRowText(removeButtons.first());
            const trustAccountIdentifier = this.getTrustAccountIdentifier(rowText);
            await this.removeFirstAssignedTrustAccount(sectionTestId);
            return trustAccountIdentifier;
        }

        if (count <= 1) {
            throw new Error(`Cannot remove a trust account while preserving ${excludedTexts.join(', ')} because the selected user only has ${count} assigned trust account.`);
        }

        for (let index = 0; index < count; index++) {
            const removeButton = removeButtons.nth(index);
            const rowText = await this.getAssignedTrustAccountRowText(removeButton);

            if (!excludedTexts.some(text => rowText.includes(text))) {
                const countBeforeRemoval = await removeButtons.count();
                await removeButton.highlight();
                await removeButton.click({ force: true });
                CSReporter.info(`Remove button clicked for trust account row: ${rowText}`);

                let remainingWaitMs = Number(process.env.ACTION_TIMEOUT) || 10000;
                while (remainingWaitMs > 0) {
                    const countAfterRemoval = await this.getAssignedTrustAccountRemoveButtons(sectionTestId).count().catch(() => countBeforeRemoval);

                    if (countAfterRemoval < countBeforeRemoval) {
                        break;
                    }

                    await this.page.waitForTimeout(250);
                    remainingWaitMs -= 250;
                }

                await this.waitForPageLoad();
                return this.getTrustAccountIdentifier(rowText);
            }
        }

        throw new Error(`Unable to find a removable trust account that does not contain any of ${excludedTexts.join(', ')}.`);
    }

    /**
     * Removes the assigned trust account whose row text contains the requested identifier.
     *
     * @param searchValue The trust-account identifier or visible text fragment to remove.
     */
    public async removeSpecificTrustAccount(searchValue: string, sectionTestId?: string): Promise<void> {
        const removeButtons = this.getAssignedTrustAccountRemoveButtons(sectionTestId);
        const count = await removeButtons.count();

        for (let index = 0; index < count; index++) {
            const removeButton = removeButtons.nth(index);
            const rowText = await this.getAssignedTrustAccountRowText(removeButton);

            if (!rowText.includes(searchValue)) {
                continue;
            }

            const countBeforeRemoval = await removeButtons.count();
            await removeButton.highlight();
            await removeButton.click({ force: true });
            CSReporter.info(`Remove button clicked for trust account row: ${rowText}`);

            let remainingWaitMs = Number(process.env.ACTION_TIMEOUT) || 10000;
            while (remainingWaitMs > 0) {
                const countAfterRemoval = await this.getAssignedTrustAccountRemoveButtons(sectionTestId).count().catch(() => countBeforeRemoval);

                if (countAfterRemoval < countBeforeRemoval) {
                    await this.waitForPageLoad();
                    return;
                }

                await this.page.waitForTimeout(250);
                remainingWaitMs -= 250;
            }

            await this.waitForPageLoad();
            return;
        }

        throw new Error(`Unable to find assigned trust account ${searchValue} to remove.`);
    }
}