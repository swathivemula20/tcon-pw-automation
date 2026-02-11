import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tcw-requests')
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
        css: 'a[href="/createrequests/"] .ctsjv-button',
        description: 'New Request Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly newRequestButton!: CSWebElement;      

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Requests Page elements initialized');
    }

}