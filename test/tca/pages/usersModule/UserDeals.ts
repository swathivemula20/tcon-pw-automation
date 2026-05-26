import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSTableUtility } from '../utilities/CTSTableUtility';

@CSPage('tca-user-deals')
export class UserDeals extends CSBasePage {
    @CSGetElement({ 
        css: '.name-text.context-text',
        description: 'User Deals Page Header',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly usersPageHeader!: CSWebElement;

    @CSGetElement({ 
        css: 'label[for="searchStringInput"]',
        description: 'User Deals Search Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchDealsLabel!: CSWebElement;

    @CSGetElement({ 
        css: '#searchStringInput',
        description: 'User Deals Search Field',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchDealsField!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-field-footer__hint',
        description: 'User Deals Search Instruction Text',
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
    public async getDealsTable(): Promise<CTSTableUtility> {
        await this.tableUtility.waitForPageReady();
        return this.tableUtility;
    }
}