import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('falcon-login')
export class LoginPage extends CSBasePage {

    @CSGetElement({
        xpath: '//input[@name="login" or @id="login"]',
        description: 'NetScaler AAA Username input field',
        waitForVisible: true,
        selfHeal: true,
        alternativeLocators: [
            'css:input[name="login"]',
            'css:input#login'
        ]
    })
    public txtbxUserName!: CSWebElement;

    @CSGetElement({
        xpath: '//input[@name="passwd" or @id="passwd"]',
        description: 'NetScaler AAA Password input field',
        waitForVisible: true,
        selfHeal: true,
        alternativeLocators: [
            'css:input[name="passwd"]',
            'css:input#passwd'
        ]
    })
    public txtbxPassword!: CSWebElement;

    @CSGetElement({
        xpath: '//a[text()="Log On"]',
        description: 'Log On button',
        waitForVisible: true,
        waitForEnabled: true,
        selfHeal: true,
        alternativeLocators: [
            'text:Log On'
        ]
    })
    public btnLogin!: CSWebElement;

    @CSGetElement({
        xpath: '//h1[text()="Home"]',
        description: 'Home page header',
        waitForVisible: true,
        alternativeLocators: [
            'text:Home'
        ]
    })
    public homeHeader!: CSWebElement;

    @CSGetElement({
        xpath: '//p[contains(text(),"Welcome, ")]/strong',
        description: 'Welcome message with username',
        alternativeLocators: [
            'css:p:has-text("Welcome") strong'
        ]
    })
    public welcomeMessage!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('LoginPage elements initialized');
    }
    public async navigate(): Promise<void> {
        const baseUrl = this.config.get('BASE_URL');
        CSReporter.info(`Navigating to Falcon login page: ${baseUrl}`);

        await this.page.goto(baseUrl, {
            timeout: 60000,
            waitUntil: 'domcontentloaded'
        });

        await this.waitForPageLoad();
    }

    public async enterUsername(username: string): Promise<void> {
        await this.txtbxUserName.waitFor({ state: 'visible', timeout: 10000 });
        await this.txtbxUserName.clear();
        await this.txtbxUserName.fill(username);
        CSReporter.info(`Username entered: ${username}`);
    }

    public async enterPassword(password: string): Promise<void> {
        await this.txtbxPassword.waitFor({ state: 'visible', timeout: 10000 });
        await this.txtbxPassword.clear();
        await this.txtbxPassword.fill(password);
        CSReporter.info('Password entered successfully');
    }

    public async clickLoginButton(): Promise<void> {
        await this.btnLogin.waitFor({ state: 'visible', timeout: 10000 });
        await this.btnLogin.click();
        CSReporter.info('Log On button clicked');
        await this.page.waitForLoadState('networkidle', { timeout: 60000 });
    }

    public async login(username: string, password: string): Promise<void> {
        CSReporter.info(`Attempting login with user: ${username}`);
            await this.enterUsername(username);
            await this.enterPassword(password);
            await this.clickLoginButton();
            await this.homeHeader.waitFor({ state: 'visible', timeout: 20000 });
            CSReporter.pass('Login successful and home page loaded');
    }
}
