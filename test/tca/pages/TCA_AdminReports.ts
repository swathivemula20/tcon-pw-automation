import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tcw-home')
export class TCAAdminReports extends CSBasePage {
    @CSGetElement({ 
        xpath: '//*[@href="/admin"]',
        description: 'Admin Module',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
        private readonly adminModule!: CSWebElement;

    @CSGetElement({ 
        xpath: '(//div[contains(text(),"Reports")])[2]',
        description: 'Reports Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 20000,
        
        
    })
     public readonly reportsHeader!: CSWebElement;

    
    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Home Page elements initialized');

    }
    public async waitForPageReady(){
        return this.reportsHeader.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

}