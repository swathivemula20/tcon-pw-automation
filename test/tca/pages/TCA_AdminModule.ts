import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-admin')
export class TCAAdminModule extends CSBasePage {
    @CSGetElement({ 
        xpath: '//*[@href="/admin"]',
        description: 'Admin Module',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
         public readonly adminModule!: CSWebElement;

    

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Home Page elements initialized');

    }
    public async waitForPageReady(){
        return this.adminModule.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

}