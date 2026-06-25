import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSTableUtility } from '../utilities/CTSTableUtility';
import { expect } from '@computershare.cct/cs-playwright-test-framework/dist/assertions/CSExpect.js';


@CSPage('tca-companies')
export class TCACompaniesPage extends CSBasePage {
    
    @CSGetElement({ 
        xpath: '//div[@class="main-pg-text"]',
        description: 'Companies Page Header',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.tc-admin-main .name-text',
        ]
    })
        public readonly companiesPageHeader!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-field__label[for="searchStringInput"]',
        description: 'Search Company Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchCompanyLabel!: CSWebElement; 

    @CSGetElement({ 
        css: '.search-input #searchStringInput',
        description: 'Search Company Field',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchCompanyField!: CSWebElement; 

     @CSGetElement({ 
        css: '.search-input .ctsjv-field-footer__hint',
        description: 'Search Field Instructions',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchCompanyInstructions!: CSWebElement;        

    @CSGetElement({ 
        css: '.ctsjv-field__label[for="Relationship Manager"]',
        description: 'Search Relationship Manager Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchRelationshipManagerLabel!: CSWebElement; 

    @CSGetElement({ 
        css: '.ctsjv-field__content[for="relationship_manager"]',
        description: 'Search Relationship Manager Field',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchRelationshipManagerField!: CSWebElement; 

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
        CSReporter.debug('Trust Connect Admin Companies Page elements initialized');
    }

    /**
     * Checks that the Companies Table is ready for interaction and returns the table utility object to interact with it
     * @returns A CTSTableUtility object to interact with
     */
    public async getCompaniesTable(): Promise<CTSTableUtility> {
        await this.tableUtility.waitForPageReady();
        return this.tableUtility;
    }
    // Method to perform search for a company using the search bar
    public async searchCompany(companyName: string): Promise<void> {
        await this.searchCompanyField.fill(companyName);
        await this.searchButton.click();
        await this.tableUtility.waitForPageReady();
    }   
    // Method to get the status of the company from the search results
    public async getCompanyStatus(): Promise<string> {
       const statuses = await this.page.locator("//tr[1]//td[3]").innerText();
        console.log("Statuses in the Status column: " + statuses);
        return statuses;
    }   

    // Method to click on the company code link in the search results to navigate to the company details page
    public async clickOnCompanyCode(): Promise<void> {
        await this.page.locator("//tr//td[1]//a").first().click();
    }   
    // Method to get the application access status of the company from the search results
    public async getApplicationAccessStatus(): Promise<string[]> {
        //await this.page.locator("//tr[1]//td[2]").waitFor({ state: 'visible', timeout: Number(process.env.EXPECT_TIMEOUT) || 10000 });
        const columnData = await this.tableUtility.getColumnData(2);
        return columnData;
    } 

    // Method to get the company date from the search results
    public async getCompanyDate(): Promise<string> {
             //await this.page.locator("//tr[1]//td[3]").waitFor({ state: 'visible', timeout: Number(process.env.EXPECT_TIMEOUT) || 10000 });
            const columnData = await this.tableUtility.getColumnData(3);
        return columnData[0];
    }

	
		 // Validating the application access of the company 
    public async getApplicationAccess(): Promise<string[]> {
        //await this.page.locator("//tr[1]//td[1]").waitFor({ state: 'visible', timeout: Number(process.env.EXPECT_TIMEOUT) || 10000 });
        const columnData = await this.tableUtility.getColumnData(1);
        return columnData;
    }
   
}
        

