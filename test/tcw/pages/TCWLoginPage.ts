import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWHomePage } from './TCWHomePage';
import { clickWithHighlight, fillWithHighlight } from '../utils/uiHelpers';

@CSPage('tcw-login')
export class TCWLoginPage extends CSBasePage {
   
    @CSGetElement({ 
        css: '.card-header .ping-logo',
        description: 'Computershare Logo',
        waitForVisible: true
    })
    private readonly computershareLogo!: CSWebElement;

    @CSGetElement({ 
        css: '.card-header h1',
        description: 'Sign In Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    private readonly signInLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.card-header p',
        description: 'Enter your credentials directions label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    private readonly directionsLabel!: CSWebElement;

    @CSGetElement({ 
        css: 'input[data-vv-as="User Name"]',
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
        css: 'input[data-vv-as="Password"]',
        description: 'Password Input Field',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[type="password"]'
        ]
    })
    private readonly passwordInput!: CSWebElement;

    @CSGetElement({
        css: '.btn[type="submit"]',
        description: 'Trust Connect Next Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private readonly nextButton!: CSWebElement;
  
    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Login Page elements initialized');
    }

    public async waitForPageReady() {
        return this.computershareLogo.isPresentWithTimeout(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

    /**
     * Enters a text into the username input field
     * @param username The username to enter
     */
    public async enterUsername(username: string) {
        CSReporter.info('Entering username');
        await fillWithHighlight(this.usernameInput, this.page, "tccmma09");
        CSReporter.pass('Username entered');
    }

    /**
     * Enters a text into the password input field
     * @param password The password to enter in the password field
     */
    public async enterPassword(password: string) {
        CSReporter.info('Entering password');
        await fillWithHighlight(this.passwordInput, this.page, "1HCaAC@PI");
        CSReporter.pass('Password entered');
    }

    /**
     * Clicks on the Next Button
     * @returns A new instance to interact with the Home Page after successful login
     */
    public async clickNextButton() {
        await clickWithHighlight(this.nextButton, this.page);
        CSReporter.info(`Login button clicked`);
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 100000) });
        const homePage = new TCWHomePage();
        await homePage.waitForPageLoad();
        await homePage.waitForPageReady();
        CSReporter.pass('Navigated to Trust Connect Home Page');
        return homePage;
    }
}