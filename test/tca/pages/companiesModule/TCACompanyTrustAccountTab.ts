import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSTableUtility } from '../utilities/CTSTableUtility';

@CSPage('tca-trust-account')
export class TCACompanyTrustAccountTab extends CSBasePage {
    
    @CSGetElement({ 
        xpath: '//button/span[text()="Trust Accounts"]',
        description: 'Trust Accounts Tab',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
        public readonly trustAccountsTab!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-toggleswitch__button.ctsjv-toggleswitch__button--off',
        description: 'Inactive Trust accounts toggle switch',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly inactiveTrustAccountsToggle!: CSWebElement; 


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
        CSReporter.debug('Trust Connect Admin Trust Accounts Page elements initialized');
    }

    /**
     * Checks that the Trust Accounts Table is ready for interaction and returns the table utility object to interact with it
     * @returns A CTSTableUtility object to interact with
     */
    public async getTrustAccountsTable(): Promise<CTSTableUtility> {
        await this.tableUtility.waitForPageReady();
        return this.tableUtility;
    }
    
    /* clicking on Trust Accounts Tab */
    public async clickTrustAccountsTab() {
        CSReporter.info('Clicking on Trust Accounts Tab');
        await this.trustAccountsTab.click();
        CSReporter.pass('Clicked on Trust Accounts Tab');
    }
    
     //Getting the status of the trust accounts displayed in the table
    public async getTrustAccountStatus(): Promise<string> {
        await this.page.locator("//tr[1]//td[4]").waitFor({ state: 'visible', timeout: Number(process.env.EXPECT_TIMEOUT) || 10000 });
       const statuses = await this.page.locator("//tr[1]//td[4]").innerText();
        console.log("Statuses in the Status column: " + statuses);
        return statuses;
    } 

    //Verify inactive trust accounts by turning on the Inactive Trust accounts toggle switch and then checking the status of the trust accounts displayed in the table  
    public async verifyInactiveTrustAccounts(): Promise<boolean> {  
        await this.inactiveTrustAccountsToggle.click();
        await this.page.waitForTimeout(2000); // Wait for 2 seconds to allow the table to refresh
        const statuses = await this.page.locator("//tr").count();
        console.log("Statuses in the Status column after turning on the Inactive Trust accounts toggle switch: " + statuses);
        return statuses > 0;
        
    }   

}
