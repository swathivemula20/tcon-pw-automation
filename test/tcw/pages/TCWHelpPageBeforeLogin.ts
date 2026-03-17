
import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';


@CSPage('tcw-help-before-login')
export class TCWHelpPageBeforeLogin extends CSBasePage {

    @CSGetElement({
        css: 'a[href*="/help"]',
        description: 'Trust Connect Help button',
        waitForVisible: true,
        selfHeal: true
    })
    public readonly helpButton!: CSWebElement;

    @CSGetElement({
        css: 'img[src="/assets/images/computershare_white.svg"]',
        description: 'Computershare Logo',
        waitForVisible: true,
        selfHeal: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    private readonly computershareLogo!: CSWebElement;


    @CSGetElement({ 
        css: '.tcon-www-header .logo-div .logo-img',
        description: 'Computershare Logo',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    public readonly cpuLogo!: CSWebElement;


    @CSGetElement({
        css: '.help-info-card-heading',
        description: 'Help Page Contact US Heading',
        waitForVisible: true,
        selfHeal: true
    })
    public readonly contactUsHeading!: CSWebElement;


    @CSGetElement({
        css: '.help-heading h1',
        description: 'Help title',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    public readonly helpPageTitle!: CSWebElement;


     @CSGetElement({
        xpath: "//span[text()='Computershare Corporate Trust Support']",
        description: 'Help Page CPU Trust Support Text',
        waitForVisible: true,
        selfHeal: true
    })
    public readonly contactUsCPUTrustSupportText!: CSWebElement;
    

    @CSGetElement({
        xpath: "//span[text()='1-800-344-5128']",
        description: 'Help Page Phone Number Text',
        waitForVisible: true,
        selfHeal: true
    })
    public readonly contactUsCPUTrustSupportPhoneText!: CSWebElement;


    @CSGetElement({
        css: 'a[href*="mailto:trustconnectsupport@computershare.com"]',
        description: 'Help Page Email URL Text',
        waitForVisible: true,
        selfHeal: true
    })
    public readonly contactUsCPUTrustSupportEmailText!: CSWebElement;



    
    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Help Page Before Login elements initialized');
    }

/**
     * Navigates to the TCW landing page
     */
    public async navigate(){
        const baseUrl = this.config.get('BASE_TCW_URL');
        CSReporter.info(`Navigating to TCW landing page: ${baseUrl}`);

        await this.page.goto(baseUrl, {
            timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000),
            waitUntil: 'domcontentloaded'
        });

        await this.waitForPageLoad();
        await this.computershareLogo.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

    public async clickHelpButton() {
        await this.helpButton.waitFor({ state: 'visible', timeout: this.config.getNumber('ACTION_TIMEOUT', 10000) });
        await this.helpButton.click();
        CSReporter.info(`Help button clicked`);
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
    }
    
}
