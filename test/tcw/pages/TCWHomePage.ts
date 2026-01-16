import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tcw-home')
export class TCWHomePage extends CSBasePage {

    @CSGetElement({ 
        css: '.logo-div .logo-img',
        description: 'Computershare Logo',
        waitForVisible: true
    })
    public readonly computershareLogo!: CSWebElement;
    
    @CSGetElement({ 
        css: '.user-text span',
        description: 'Account Holder Full Name',
        waitForVisible: true
    })
    public readonly fullNameText!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Home Page elements initialized');
    }

    waitForPageLoad(): Promise<void> {
        super.waitForPageLoad();
        return this.computershareLogo.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }
}