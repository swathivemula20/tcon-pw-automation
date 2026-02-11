import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tcw-requests')
export class TCARequestsPage extends CSBasePage {
    @CSGetElement({ 
        xpath: '//div[@class="main-pg-text"]',
        description: 'Request Page Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.tc-admin-main .name-text',
        ]
    })
        private readonly requestPageHeader!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Requests Page elements initialized');
    }

}