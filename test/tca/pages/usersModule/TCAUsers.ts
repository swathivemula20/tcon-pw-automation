import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSTableUtility } from '../utilities/CTSTableUtility';

@CSPage('tca-users')
export class TCAUsersPage extends CSBasePage {

    @CSGetElement({ 
        xpath: '//div[@class="main-pg-text"]',
        description: 'Users Page Header',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.tc-admin-main .name-text',
        ]
    })
        public readonly usersPageHeader!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-field__label[for="searchStringInput"]',
        description: 'Search Field Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchUsersLabel!: CSWebElement; 

    @CSGetElement({ 
        css: '.search-input #searchStringInput',
        description: 'Search Field',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchUsersField!: CSWebElement; 

    @CSGetElement({ 
        css: '.search-input .ctsjv-field-footer__hint',
        description: 'Search Field Instructions',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchUsersInstructions!: CSWebElement; 

    @CSGetElement({ 
        css: '.ctsjv-select .ctsjv-select__label',
        description: 'Search Status label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchStatusLabel!: CSWebElement; 

    @CSGetElement({ 
        css: 'button[name="statusCode"]',
        description: 'Search Status Dropdown',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchStatusDropdown!: CSWebElement; 

    @CSGetElement({ 
        css: '.search-filter-buttons .ctsjv-button--outline',
        description: 'Search Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchButton!: CSWebElement;    

    @CSGetElement({ 
        css: '.search-filter-buttons .ctsjv-button--simple',
        description: 'Clear Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly clearButton!: CSWebElement;      

    @CSGetElement({ 
        xpath: '//span[contains(text(), "EXPORT RESULTS")]', //TODO: update when Levi update code
        description: 'Export Results',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly exportResults!: CSWebElement;

        
    private readonly tableUtility: CTSTableUtility = new CTSTableUtility();      

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Users Page elements initialized');
    }

    public async waitForPageReady(){
        await this.page.waitForLoadState('domcontentloaded', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        await this.searchButton.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
        await this.tableUtility.waitForPageReady();
    }

    /**
     * Checks that the Users Table is ready for interaction and returns the table utility object to interact with it
     * @returns A CTSTableUtility object to interact with
     */
    public async getUsersTable(): Promise<CTSTableUtility> {
        await this.tableUtility.waitForPageReady();
        return this.tableUtility;
    }

   // Method to get the application access status of the user from the search results
    public getUserApplicationAccessStatus(): CSWebElement {
        return this.page.locator("//tr//td[2]").first();
        
    }   
    // Method to get the user date from the search results
    public async getUserDate(): Promise<string> {
        return await this.page.locator("//tr//td[3]").first().innerText();
    }  

}