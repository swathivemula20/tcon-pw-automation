import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSTableUtility } from '../utilities/CTSTableUtility';

@CSPage('tca-usersTab')
export class TCACompanyUserTab extends CSBasePage {
    
    @CSGetElement({ 
        xpath: '//button/span[text()="Users"]',
        description: 'Users Tab',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
        public readonly usersTab!: CSWebElement;

    @CSGetElement({ 
        // xpath: '//span[contains(text(), "Status")]',
        css: '.ctsjv-select .ctsjv-select__label',
        description: 'Status Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchStatusLabel!: CSWebElement; 


    @CSGetElement({ 
        css: 'button[name="statusCode"]',
        description: 'Status Dropdown',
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
        xpath: '//span[contains(text(), "EXPORT RESULTS")]',
        description: 'Export Results',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly exportResults!: CSWebElement;

   
    public async waitForPageReady(){
        await this.page.waitForLoadState('domcontentloaded', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        await this.searchButton.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
        await this.tableUtility.waitForPageReady();
   }

    private readonly tableUtility: CTSTableUtility = new CTSTableUtility();  

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Users Page elements initialized');
    }

    /**
     * Checks that the Users Table is ready for interaction and returns the table utility object to interact with it
     * @returns A CTSTableUtility object to interact with
     */
    public async getUsersTable(): Promise<CTSTableUtility> {
        await this.tableUtility.waitForPageReady();
        return this.tableUtility;
    }
     //click on Users Tab in company module
   
    public async clickUsersTab() {
        CSReporter.info('Clicking on Users Tab');
        await this.usersTab.click();
        CSReporter.pass('Clicked on Users Tab');
    }
    //get the status of the user in the Status column of Users table
    public async getUserStatus(): Promise<string> {
        await this.page.locator("//tr[1]//td[5]").waitFor({ state: 'visible', timeout: Number(process.env.EXPECT_TIMEOUT) || 10000 });
        const statuses = await this.page.locator("//tr[1]//td[5]").innerText();
        console.log("Statuses in the Status column: " + statuses);
        return statuses;
    }   
       

}
