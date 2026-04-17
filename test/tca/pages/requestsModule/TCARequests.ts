import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSTableUtility } from '../utilities/CTSTableUtility';
import { TCARequestInformation } from './TCARequestInformation';

@CSPage('tca-requests')
export class TCARequestsPage extends CSBasePage {

    @CSGetElement({ 
        xpath: '//div[@class="main-pg-text"]',
        description: 'Request Page Header',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.tc-admin-main .name-text',
        ]
    })
        public readonly requestPageHeader!: CSWebElement;

    @CSGetElement({ 
        css: '.search-input #requestSearch',
        description: 'Search Field',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchRequestsField!: CSWebElement; 

    @CSGetElement({ 
        css: '.ctsjv-field__label[for="requestSearch"]',
        description: 'Search Field Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchRequestsLabel!: CSWebElement; 

    @CSGetElement({ 
        css: '.search-input .ctsjv-field-footer__hint',
        description: 'Search Field Instructions',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchRequestsInstructions!: CSWebElement; 

    @CSGetElement({ 
        css: 'button[name="requestStatusCode"]',
        description: 'Search Status Dropdown',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchStatusDropdown!: CSWebElement; 

    @CSGetElement({ 
        css: '.ctsjv-select .ctsjv-select__label',
        description: 'Search Status label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly searchStatusLabel!: CSWebElement; 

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
        css: '.main-pg-text + .ctsjv-row > div:nth-of-type(2) .ctsjv-button',
        description: 'Send to IDP Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly sendToIDPButton!: CSWebElement;  

    @CSGetElement({ 
        css: 'a[href="/createrequests/"] .ctsjv-button',
        description: 'New Request Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly newRequestButton!: CSWebElement; 
        
    private readonly tableUtility: CTSTableUtility = new CTSTableUtility();      

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Requests Page elements initialized');
    }

    public async waitForPageReady(){
        return await this.sendToIDPButton.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

    /**
     * Checks that the Requests Table is ready for interaction and returns the table utility object to interact with it
     * @returns A CTSTableUtility object to interact with
     */
    public async getRequestTable(): Promise<CTSTableUtility> {
        await this.tableUtility.waitForPageReady();
        return this.tableUtility;
    }

    /***
     * Clicks the New Request button and navigates to the Request Information page
     * @returns an instance of the TCARequestInformation page object for further interactions on that page
     */
    public async clickNewRequestButton(): Promise<TCARequestInformation> {
        await this.newRequestButton.click();
        const requestInformationPage = new TCARequestInformation();
        CSReporter.info('Clicked on New Request Button');
        await requestInformationPage.waitForPageReady();
        return requestInformationPage;
    }
  public async (): Promise<TCARequestInformation> {
        await this.newRequestButton.click();
        const requestInformationPage = new TCARequestInformation();
        CSReporter.info('Clicked on New Request Button');
        await requestInformationPage.waitForPageReady();
        return requestInformationPage;
    }

}