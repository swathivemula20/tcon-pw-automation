import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSTableUtility } from '../utilities/CTSTableUtility';

@CSPage('tca-user-relationship-managers')
export class UserRelationshipManagers extends CSBasePage {
    @CSGetElement({ 
        css: '.name-text.context-text',
        description: 'User Relationship Managers Page Header',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly usersPageHeader!: CSWebElement;

    @CSGetElement({ 
        css: 'label[for="searchStringInput"]',
        description: 'User Relationship Managers Search Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchRelationshipManagerLabel!: CSWebElement;

    @CSGetElement({ 
        css: '#searchStringInput',
        description: 'User Relationship Managers Search Field',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchRelationshipManagerField!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-field-footer__hint',
        description: 'User Relationship Managers Search Instruction Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchInstructionText!: CSWebElement;

    @CSGetElement({ 
        css: '.search-filter-buttons > button:first-child',
        description: 'User Relationship Managers Search Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchButton!: CSWebElement;

    @CSGetElement({ 
        css: '.search-filter-buttons > button:last-child',
        description: 'User Deals Clear Button',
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
    public async getRelationshipManagersTable(): Promise<CTSTableUtility> {
        await this.tableUtility.waitForPageReady();
        return this.tableUtility;
    }
}