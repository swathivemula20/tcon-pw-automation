import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tcw-requests')
export class TCARequestsPage extends CSBasePage {
    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Requests Page elements initialized');
    }

}