import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWHomePage } from './TCWHomePage';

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

      @CSGetElement({
    css: ".inquiry-link",
    description: "Inquiry Link",
    waitForClickable: true,
    timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
    selfHeal: true
  })
  private inquiryLink!: CSWebElement;

  @CSGetElement({
    xpath: "(//h2)[1]",
    description: "Title on Submit Inquiry page",
    waitForClickable: true,
    timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
    selfHeal: true
  })
  private submitInquiryPage!: CSWebElement;
  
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
        await this.usernameInput.fill(username);
        CSReporter.pass('Username entered');
    }

    /**
     * Enters a text into the password input field
     * @param password The password to enter in the password field
     */
    public async enterPassword(password: string) {
        CSReporter.info('Entering password');
        await this.passwordInput.fill(password);
        CSReporter.pass('Password entered');
    }

    /**
     * Clicks on the Next Button
     * @returns A new instance to interact with the Home Page after successful login
     */
    public async clickNextButton() {
        await this.nextButton.click();
        CSReporter.info(`Login button clicked`);
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 100000) });
        const homePage = new TCWHomePage();
        await homePage.waitForPageLoad();
        await homePage.waitForPageReady();
         await homePage.waitForPageLoad();
        CSReporter.pass('Navigated to Trust Connect Home Page');
        return homePage;
    }

       public async clickSubmitLink(): Promise<void> {
    await this.inquiryLink.click();
  }
       public async submitInquiryPagesDisplayed(): Promise<void> {
    await this.submitInquiryPage.isVisible();
  }

  public async clickontheInquiryIDlink(): Promise<void> {
    await this.inquiryID.click();
  } 

   @CSGetElement({
    xpath:"//span[text()='Inquiry ID']",
    description: "Inquiry ID link on Submitted Inquiries page",
    waitForClickable: true,
    timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
    selfHeal: true
  })
  private inquiryID!: CSWebElement;

}