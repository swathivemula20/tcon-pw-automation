import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSDropDownUtility } from '../../utilities/CTS_DropDownUtility';
import { CTSTableUtility } from '../../utilities/CTSTableUtility';
import { error } from 'console';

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
        description: 'Email Label',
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
        description: 'Username Label',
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
        css: ".username-dd",
        description: 'Username Display',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly usernameDisplayLabel!: CSWebElement;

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
        css: "div[data-testid='CTPR'] .ctsjv-section__header > .ctsjv-button--simple",
        description: 'Expand Account Activity toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandAccountActivityToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='CTID'] .ctsjv-section__header > .ctsjv-button--simple",
        description: 'Expand Account Statement toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandAccountStatementToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='VLTNA'] .ctsjv-section__header > .ctsjv-button--simple",
        description: 'Expand CLO ABL toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandCLOABLToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='EMBTMDC'] .ctsjv-section__header > .ctsjv-button--simple",
        description: 'Expand Mortgage Document Custody toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandMortgageDocumentCustodyToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='EMBTABDC'] .ctsjv-section__header > .ctsjv-button--simple",
        description: 'Expand Asset-Backed Document Custody toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandAssetBackedDocumentCustodyToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='TCTD'] .ctsjv-section__header > .ctsjv-button--simple",
        description: 'Expand Trade Entry toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandTradeSettlementToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='WIRES'] .ctsjv-section__header > .ctsjv-button--simple",
        description: 'Expand Cash Movement toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandCashMovementToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='FANA'] .ctsjv-section__header > .ctsjv-button--simple",
        description: 'Expand Future A toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandFutureAToggle!: CSWebElement;

    @CSGetElement({
        css: "div[data-testid='FBA'] .ctsjv-section__header > .ctsjv-button--simple",
        description: 'Expand Future B toggle',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandFutureBToggle!: CSWebElement;
    
    @CSGetElement({
        css: "div[data-testid='CTPR'] .ctsjv-section__header > y.ctsjv-toggleswitch + div",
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
        css: ".text-dark .ctsjv-expandable--expanded .ctsjv-row:last-of-type .ctsjv-button",
        description: 'Remove All Link',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly removeAllButton!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded[aria-hidden='false'] .ctsjv-table",
        description: 'App Access Table Root',
        waitForClickable: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000
    })
    public readonly appAccessTableRoot!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded[aria-hidden='false'] button[data-testid='select-all-button'], .text-dark .ctsjv-expandable--expanded[aria-hidden='false'] .button-select-all, .text-dark .ctsjv-expandable--expanded[aria-hidden='false'] button[data-testid='select-all-deals-button']",
        description: 'Add All Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly addAllButton!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded[aria-hidden='false'] div[class*='ctsjv-col--desk']:nth-of-type(2) .ctsjv-button:first-of-type",
        description: 'Add Selected Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly addSelectedButton!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded[aria-hidden='false'] div:nth-of-type(1) > .ctsjv-radio-button",
        description: 'View Only radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly viewOnlyRadioButton!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(1) > .ctsjv-radio-button label",
        description: 'View Only radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly viewOnlyRadioLabel!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(1) > .ctsjv-radio-button + p",
        description: 'View Only radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly viewOnlyRadioDescription!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(2) > .ctsjv-radio-button",
        description: 'Submit Only / Hypo Access radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly submitOnlyHypoRadioButton!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(2) > .ctsjv-radio-button label",
        description: 'Submit Only / Hypo Access radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly submitOnlyHypoRadioLabel!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(2) > .ctsjv-radio-button + p",
        description: 'Submit Only / Hypo Access radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly submitOnlyHypoRadioDescription!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(3) > .ctsjv-radio-button",
        description: 'Submit Approve - All radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly submitApproveAllRadioButton!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(3) > .ctsjv-radio-button label",
        description: 'Submit Approve - All radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly submitApproveAllRadioLabel!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(3) > .ctsjv-radio-button + p",
        description: 'Submit Approve - All radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly submitApproveAllRadioDescription!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(4) > .ctsjv-radio-button",
        description: 'Submit Approve - Others radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly submitApproveOthersRadioButton!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(4) > .ctsjv-radio-button label",
        description: 'Submit Approve - Others radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly submitApproveOthersRadioLabel!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(4) > .ctsjv-radio-button + p",
        description: 'Submit Approve - Others radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly submitApproveOthersRadioDescription!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(5) > .ctsjv-radio-button",
        description: 'Approve Only radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approveOnlyRadioButton!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(5) > .ctsjv-radio-button label",
        description: 'Approve Only radio button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approveOnlyRadioLabel!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded div:nth-of-type(5) > .ctsjv-radio-button + p",
        description: 'Approve Only radio description',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approveOnlyRadioDescription!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded .ctsjv-select .ctsjv-select__label",
        description: 'Role Title',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly assignedRoleTitle!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded .ctsjv-select .ctsjv-select__button",
        description: 'Role Dropdown',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly assignedRoleDropdown!: CSWebElement;
    
    @CSGetElement({
        css: ".text-dark .ctsjv-expandable--expanded .assign-role-btn",
        description: 'Role Assign Button',
        waitForClickable: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly assignRoleButton!: CSWebElement;

    @CSGetElement({
        className: "text-danger",
        description: 'Trust Account Access Error Message',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly trustAccountAccessErrorMessageBy!: CSWebElement;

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
        css: '.ctsjv-section__body-content > div > div',
        description: 'Edit User Listing',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly editUserListing!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-section > .ctsjv-expandable--expanded .ctsjv-button:first-of-type",
        description: 'Add User Button',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly addUserButton!: CSWebElement;

    @CSGetElement({
        css: ".div[class*='ctsjv-waitmessage']",
        description: 'Wait Spinner',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000
    })
    public readonly waitSpinner!: CSWebElement;

    // ------------------------------------------------ Modify User specific elements ------------------------------------------
    

    @CSGetElement({
        css: "button[aria-owns='modifySelect-listbox']",
        description: 'Select User Dropdown',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            "xpath://label[normalize-space()='User(s)']/following::*[contains(@class,'select')][1]",
            "xpath://button[@role='combobox' and .//*[contains(normalize-space(),'Select user')]][1]"
        ]
    })
    public readonly selectModifyUserDropdown!: CSWebElement;

    @CSGetElement({
        xpath: "//label[normalize-space()='User(s)']/following::button[(normalize-space()='Modify' or .//*[normalize-space()='Modify'] or @aria-label='Modify') and not(@disabled) and (not(@aria-disabled) or @aria-disabled='false')][1]",
        description: 'Modify User Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            "xpath://button[(normalize-space()='Modify' or .//*[normalize-space()='Modify'] or @aria-label='Modify') and not(@disabled) and (not(@aria-disabled) or @aria-disabled='false')][1]",
            "xpath://*[normalize-space()='Modify']/ancestor::button[not(@disabled) and (not(@aria-disabled) or @aria-disabled='false')][1]"
        ]
    })
    public readonly modifyUserButton!: CSWebElement;

    private readonly editUserLabelBy: string = "div[class*='input-label']";
    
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
        const root = this.page.locator((await this.appAccessTableRoot.getLocatorInfo()).selectorValue).filter({visible: true});
        const accessTable = new CTSTableUtility(root);
        await accessTable.waitForPageLoad();
        await accessTable.waitForPageReady();
        return accessTable;
    }

    /***
     * Clicks the generate username button and waits for the username to be generated and populated in the username textbox.
     */
    public async genereateUserName() {      
        let timeout = Number(process.env.ACTION_TIMEOUT) || 10000; 
        await this.generateUsernameButton.click();
        for(let i = 0; i < timeout; i+1000){ // Polling every 1000ms to check if the username has been generated and populated in the username textbox, or until the timeout is reached            
            const value = await this.usernameTextbox.getAttribute("value");
            if(value?.length! > 0){
                return value || "";
            }
            await this.waitOneSecond();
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

    /***
     * Finds a random User to edit and opens the editor
     */
    public async clickRandomUserToEdit(): Promise<void>{
        const buttons = await this.editUserButton.all();
        let count = buttons.length;
        const randomSelect = Math.floor(Math.random() * count);
        buttons[randomSelect].click();
        this.waitForPageLoad();
        this.editUserButton.first().waitForDetached();
        await this.waitForPageLoad();
        await this.primaryPhoneLabel.waitForVisible();
    }

    /***
     * Searches for a user to edit from the list and clicks the edit button
     */
    public async findUserToEdit(user: string): Promise<void> {
        CSReporter.debug("Looking for a user to edit...")
        await this.waitOneSecond();
        if(await this.waitSpinner.isVisible()){
            await this.waitSpinner.waitForDetached();
        }
        let userData = await this.getUserDataFromEditList(user);
        const selection = Number(userData[0]);
        // Use data returned to click on the User's edit button
        const buttons = await this.editUserButton.all();
        await buttons[selection].click();
        await this.waitForPageLoad();
        await this.lastNameTextbox.waitForVisible();
        CSReporter.pass(`Selected the user ${user} to edit on the card.`)
    }

    /***
     * Goes through all the available editable users displayed on the screen and returns it's displayed data.
     * @param user The user information to search for on the entry
     * @returns a string[] containing the information. First entry is the row, followed by each entry on the listing.
     */
    public async getUserDataFromEditList(user:string): Promise<string[]>{ // TODO: Possibly replace with data object return later
        CSReporter.debug(`Begun looking for ${user} among the list of editable selections on the card....`)
        let userData:string[] = [];
        
        // Loop through the user data, find the user we need and return the info saved on the panel as well as which panel number it was.
        await this.waitOneSecond(); // TODO: Remove once we have a better idea what could force a better wait
        await this.editUserButton.first().waitForVisible();
        const rows = await this.editUserListing.all();
        const length = rows.length;
        for(let iterator = 0; iterator < length; iterator++){
            let text: string = await rows[iterator].innerText();
            CSReporter.debug(`Checking for ${text} against ${user}`);
            if(text.trim().includes(user.trim())){
                userData.push(iterator.toString());
                const labels = await rows[iterator].locator(this.editUserLabelBy).all();
                for(const label of labels){
                    let userText: string = await label.innerText();
                    userData.push(userText.trim());
                }
                CSReporter.debug(`Found the user: ${userData}`);
                break;
            }
        }
        if(userData.length<1){
            CSReporter.fail("Could not find an user entry to edit for: " + user);
            throw new Error("Could not find an user entry to edit for: " + user);
        }
        CSReporter.pass(`Returning the data found on ${user} on the list of editable users.`);
        return userData;
    }

	/***
	 *  Relationship Manager get Text
	 * @param input the manager to start searching for
	 * @param clearFirst true to clean out the box first
	 * @return a CTS_SearchDropdown to get the manager with
	 */
	public async inputAppAccessItemSearchText( name: string, clearFirst: boolean = false) {
        await this.searchInputTextbox.highlight();		
		if(clearFirst) {
			await this.searchInputTextbox.clear();
			CSReporter.debug("Cleared the textbox");
		}
		await this.searchInputTextbox.pressSequentially(name, {delay: 500, timeout: 30000}); // Will make sure the fill feature works with search fields
		CSReporter.info("Entered the Search Text: "+ name);
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        const dropDown = new CTSDropDownUtility();
        await dropDown.waitForPageReady();
        return dropDown;
	}
}