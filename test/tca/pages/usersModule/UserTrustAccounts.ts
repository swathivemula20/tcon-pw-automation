import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSTableUtility } from '../utilities/CTSTableUtility';

@CSPage('tca-user-trust-accounts')
export class UserTrustAccounts extends CSBasePage {
    @CSGetElement({ 
        css: '.name-text',
        description: 'User Trust Accounts Page Header',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly usersPageHeader!: CSWebElement;

    @CSGetElement({ 
        css: 'label[for="searchStringInput"]',
        description: 'User Trust Accounts Search Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchTrustAccountsLabel!: CSWebElement;

    @CSGetElement({ 
        css: '#searchStringInput',
        description: 'User Trust Accounts Search Field',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchTrustAccountsField!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-field-footer__hint',
        description: 'User Trust Accounts Search Instruction Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchInstructionText!: CSWebElement;

    @CSGetElement({ 
        css: '.search-filter-buttons > button:first-child',
        description: 'User Trust Accounts Search Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchButton!: CSWebElement;

    @CSGetElement({ 
        css: '.search-filter-buttons > button:last-child',
        description: 'User Trust Accounts Clear Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly clearButton!: CSWebElement;

    private readonly tableUtility: CTSTableUtility = new CTSTableUtility();      

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Users Module Deals Page elements initialized');
    }

    async waitForPageReady() {
        await this.usersPageHeader.waitForVisible();
    }

    /**
     * Checks that the table e is ready for interaction and returns the table utility object to interact with it
     * @returns A CTSTableUtility object to interact with
     */
    public async getTrustAccountsTable(): Promise<CTSTableUtility> {
        await this.tableUtility.waitForPageReady();
        return this.tableUtility;
    }


      //Getting the status of the trust accounts displayed in the table
    public async getUserTrustAccountStatus(): Promise<string[]> {
        await this.page.locator("//tr[1]//td[6]").waitFor({ state: 'visible', timeout: Number(process.env.EXPECT_TIMEOUT) || 10000 });
        const statuses = await this.tableUtility.getColumnData(6);
        console.log("Statuses in the Status column: " + statuses);
        return statuses;
    } 
}