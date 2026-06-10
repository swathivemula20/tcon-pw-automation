import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CSBrowserManager } from '@computershare.cct/cs-playwright-test-framework/browser';
import { TCWLoginPage } from './TCWLoginPage';

@CSPage('tcw-landing')
export class TCWLandingPage extends CSBasePage {

    @CSGetElement({
        css: 'a[href="/help"]',
        description: 'Trust Connect Help button',
        waitForVisible: true,
        selfHeal: true
    })
    public readonly helpButton!: CSWebElement;

    @CSGetElement({
        css: 'main form[name="login-form"] button[type="submit"]',
        description: 'Trust Connect Login Button',
        waitForClickable: true,
        selfHeal: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        alternativeLocators: [
            'css:form[name="login-form"] button:nth-of-type(1)'
        ]
    })
    public readonly loginButton!: CSWebElement;

    @CSGetElement({
        css: 'img[src="/assets/images/computershare_white.svg"]',
        description: 'Computershare Logo',
        waitForVisible: true,
        selfHeal: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    public readonly computershareLogo!: CSWebElement;

    @CSGetElement({
        css: '.standard-main-class h1',
        description: 'TrustConnect title',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    private readonly trustConnectTitle!: CSWebElement;

    @CSGetElement({
        css: '.standard-main-class p',
        description: 'Welcome message',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    private readonly welcomeMessage!: CSWebElement;

    @CSGetElement({ 
        id: 'doneButton',
        description: 'Done Button',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly publicNewsDoneButton!: CSWebElement;

     @CSGetElement({ 
        css: '.public-news-content',
        description: 'Public News Content',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly publicNewsContent!: CSWebElement;

    @CSGetElement({
        css: 'footer div > span',
        description: 'Learn more at a website message',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    private readonly learnMoreMessage!: CSWebElement;

    @CSGetElement({
        css: 'a[href*="https://www.computershare.com/trustconnect"]',
        description: 'Trust Connect link',
        waitForClickable: true,
        selfHeal: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000
    })
    private readonly trustConnectLink!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Landing Page elements initialized');
    }

    /**
     * Navigates to the TCW landing page
     */
    public async navigate(){
        const baseUrl = this.config.get('BASE_TCW_URL');
        CSReporter.info(`Navigating to TCW landing page: ${baseUrl}`);

        const gotoOptions = {
            timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000),
            waitUntil: 'domcontentloaded' as const
        };

        const recoverClosedPageEnabled = String(this.config.get('TCW_RECOVER_CLOSED_PAGE', 'false')).toLowerCase() === 'true';
        const recoverClosedPage = async (): Promise<void> => {
            const browserManager = CSBrowserManager.getInstance();
            await browserManager.closePage();
            await browserManager.launch(this.config.get('BROWSER', 'chrome'));
            this.updatePageReference(browserManager.getPage());
            // Clear cached CSWebElement instances so they bind to the new page
            (this as any)._elements = {};
        };

        try {
            await this.page.goto(baseUrl, gotoOptions);
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            const isClosed = (() => {
                try {
                    return Boolean(this.page?.isClosed?.());
                } catch {
                    return true;
                }
            })();

            if (recoverClosedPageEnabled && (isClosed || message.includes('Target page, context or browser has been closed'))) {
                CSReporter.warn('Navigation failed due to closed page; recovery is enabled, retrying with a fresh page');
                await recoverClosedPage();
                await this.page.goto(baseUrl, gotoOptions);
            } else {
                throw error;
            }
        }

        await this.waitForPageLoad();
        await this.computershareLogo.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

    public async clickLoginButton() {
        await this.loginButton.waitFor({ state: 'visible', timeout: this.config.getNumber('ACTION_TIMEOUT', 10000) });
        await this.loginButton.click();
        CSReporter.info(`Login button clicked`);
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        return new TCWLoginPage(); 
    }

    public async clickHelpButton() {
        const isPopupVisible = await this.publicNewsDoneButton.isVisible().catch(() => false);
        if (isPopupVisible) {
            CSReporter.info('Pre-login Public News pop-up detected; dismissing before clicking Help');
            await this.publicNewsDoneButton.click();
        }
        await this.helpButton.waitFor({ state: 'visible', timeout: this.config.getNumber('ACTION_TIMEOUT', 10000) });
        await this.helpButton.click();
        CSReporter.info(`Help button clicked`);
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
    }
    
}
