import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCAHomePage } from './TCAHomePage';

@CSPage('tca-login')
export class TCALoginPage extends CSBasePage {

    @CSGetElement({ 
        xpath: '//input[@name="login"]',
        description: 'Username Input Field',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="username"]',
        ]
    })
    private readonly usernameInput!: CSWebElement;

    @CSGetElement({ 
        xpath: '//input[@name="passwd"]',
        description: 'Password Input Field',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[type="password"]',
        ]
    })
    private readonly passwordInput!: CSWebElement;

    @CSGetElement({
        xpath: '//a[@id="nsg-x1-logon-button"]',
        description: 'Trust Connect Login Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private readonly loginButton!: CSWebElement;

    
      @CSGetElement({
        css: 'a[href*="https://trustconnectadmin-sit.k8sapp.americas.cshare.net"]',
        description: 'Trust Connect Admin Link',
        waitForVisible: true,
        selfHeal: true
    })
    private readonly trustConnectLink!: CSWebElement;

    

    /**
     * Navigates to the TCA landing page
     */
    public async navigate(){
        const baseUrl = this.config.get('BASE_TCA_URL');
        const navigationTimeout = this.config.getNumber('NAVIGATION_TIMEOUT', 10000);
        const usernameLocator = this.page.locator('input[name="login"], .form-control[autocomplete="username"]').first();
        const passwordLocator = this.page.locator('input[name="passwd"], .form-control[type="password"]').first();
        const loginButtonLocator = this.page.locator('#nsg-x1-logon-button').first();
        let lastError: unknown;

        for (let attempt = 1; attempt <= 3; attempt++) {
            CSReporter.info(`Navigating to TCA landing page: ${baseUrl} (attempt ${attempt}/3)`);

            try {
                await this.page.goto(baseUrl, {
                    timeout: navigationTimeout,
                    waitUntil: 'domcontentloaded'
                });

                await this.waitForPageLoad();
                await usernameLocator.waitFor({ state: 'visible', timeout: navigationTimeout });
                await passwordLocator.waitFor({ state: 'visible', timeout: navigationTimeout });
                await loginButtonLocator.waitFor({ state: 'visible', timeout: navigationTimeout });
                return;
            } catch (error) {
                lastError = error;
                const loadingScreenVisible = await this.page
                    .locator('text=NetScaler AAA')
                    .first()
                    .isVisible()
                    .catch(() => false);

                CSReporter.warn(
                    `TCA landing page did not finish loading on attempt ${attempt}/3${loadingScreenVisible ? ' and remained on the NetScaler loading screen' : ''}.`
                );

                if (attempt < 3) {
                    await this.page.goto('about:blank', {
                        timeout: navigationTimeout,
                        waitUntil: 'domcontentloaded'
                    }).catch(() => undefined);
                }
            }
        }

        throw lastError;
    }

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Landing Page elements initialized');
    }

    /**
     * Enters a text into the username input field
     * @param username The username to enter
     */
    public async enterUsername(username: string) {
        CSReporter.info('Entering username');
        await this.usernameInput.waitForVisible();
        await this.usernameInput.fill(username);
        CSReporter.pass('Username entered');
    }

    /**
     * Enters a text into the password input field
     * @param password The password to enter in the password field
     */
    public async enterPassword(password: string) {
        CSReporter.info('Entering password');
        const processedPassword = Buffer.from(password, 'base64').toString('utf-8');
        await this.passwordInput.fill(processedPassword);
        CSReporter.pass('Password entered');
    }

    /**
     * Clicks on the Login Button
     * @returns A new instance to interact with the Home Page after successful login
     */
    public async clickLoginButton() {
        await this.loginButton.click();
        CSReporter.info(`Login button clicked`);
        await this.loginButton.waitForDetached();
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        const homePage = new TCAHomePage();
        await homePage.waitForPageLoad();
        CSReporter.pass('Navigated to Trust Connect Home Page');
        return homePage;
    }
}