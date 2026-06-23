import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSTableUtility } from '../utilities/CTSTableUtility';

@CSPage('tca-requestTab')
export class TCACompaniesRequestTab extends CSBasePage {
    
    @CSGetElement({ 
        xpath: '//button/span[text()="Requests"]',
        description: 'Request Tab',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
    })
        public readonly requestTab!: CSWebElement;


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
        CSReporter.debug('Trust Connect Admin Request Page elements initialized');
    }
      
    // Method to get the status of the company from the search results
    public async getCompanyRequestStatus(): Promise<string> {
        await this.page.locator("//tr[1]//td[6]").waitFor({ state: 'visible', timeout: Number(process.env.EXPECT_TIMEOUT) || 10000 });
        const statuses = await this.page.locator("//tr[1]//td[6]").innerText();
        console.log("Statuses in the Status column: " + statuses);
        return statuses;
    }   

    // Method to click on the Request Tab
    public async clickRequestTab(): Promise<void> {
        await this.requestTab.click();
    }   

}
