import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-admin-reports')
export class TCAAdminReports extends CSBasePage {
     @CSGetElement({ 
        xpath: '//span[text()="Reports"]',
        description: 'Reports Tab',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
        public readonly reportsTab!: CSWebElement; 

    @CSGetElement({ 
        css: '[data-testid="report-information"]',
        description: 'Reports Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        
        
    })
     public readonly reportsHeader!: CSWebElement;

    
    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Home Page elements initialized');

    }
    public async waitForPageReady(){
        return this.reportsHeader.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

}