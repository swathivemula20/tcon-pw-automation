import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tcw-home')
export class TCWHomePage extends CSBasePage {

    @CSGetElement({ 
        css: '.tcon-www-header .logo-div .logo-img',
        description: 'Computershare Landing Logo',
        waitForVisible: true
    })
    public readonly cpuLogo!: CSWebElement;
    
    @CSGetElement({ 
        css: '.user-text span',
        description: 'Account Holder Full Name',
        waitForVisible: true
    })
    public readonly fullNameText!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Home Page elements initialized');
    }

    waitForPageLoad(){
        super.waitForPageLoad();
        return this.cpuLogo.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }
}