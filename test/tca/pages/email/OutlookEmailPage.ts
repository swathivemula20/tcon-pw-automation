import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('outlook-email-utility')
export class OutlookEmailPage extends CSBasePage {

    @CSGetElement({ 
        css: 'input[name="loginfmt"]',
        description: 'Username Input',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly usernameInput!: CSWebElement;

    @CSGetElement({ 
        css: 'input[name="passwd"]',
        description: 'Password Input',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly passwordInput!: CSWebElement;

    @CSGetElement({
        id: 'idA_PWD_ForgotPassword',
        description: 'Forgot Password link',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly forgotPasswordLink!: CSWebElement;

    @CSGetElement({ 
        css: 'input[type="submit"]',
        description: 'Login Next Button',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly loginNextButton!: CSWebElement;

    @CSGetElement({ 
        css: '#heading[data-bind*="errorTitle"]',
        description: 'Switch Profile Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly switchProfileTitle!: CSWebElement;

    @CSGetElement({ 
        css: '#folderPanePinFavoritesFolderContainer div[id*="primaryMailboxRoot"]',
        description: 'Inbox Root',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly inboxTitle!: CSWebElement;

    @CSGetElement({ 
        css: 'div[title*="Inbox"]',
        description: 'Inbox folder',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly inboxFolder!: CSWebElement;

    @CSGetElement({ 
        css: 'div[data-testid="virtuoso-item-list"] div',
        description: 'Email List Item',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly emailListItem!: CSWebElement;

    @CSGetElement({ 
        css: 'div[aria-label="Message body"]',
        description: 'Message Body',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly messageBody!: CSWebElement;


    private readonly emailURL: string = 'https://outlook.office365.com/mail/';

    protected initializeElements(): void {
        CSReporter.debug('Outlook Page elements initialized');
    }

    /**
     * Navigates to Outlook
     */
    public async navigate(){
        CSReporter.debug(`Navigating to Outlook page: ${this.emailURL}`);

        await this.page.goto(this.emailURL, {
            timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000),
            waitUntil: 'domcontentloaded'
        });

        await this.waitForPageLoad();   
        CSReporter.info(`Navigated to Outlook successfully`);     
    }

    public async loginToOutlook(username: string, password: string){
        CSReporter.debug(`Logging into Outlook with username: ${username}`);
        await this.usernameInput.waitForVisible();
        await this.usernameInput.type(username);
        await this.loginNextButton.click();
        await this.forgotPasswordLink.waitForVisible(Number(process.env.NAVIGATION_TIMEOUT) || 10000);
        await this.passwordInput.waitForVisible();
        const processedPassword = Buffer.from(password, 'base64').toString('utf-8');
        await this.passwordInput.type(processedPassword.trim());
        await this.loginNextButton.click(); 
        await this.loginNextButton.waitForDetached();
        await this.waitForPageLoad();
        await this.inboxTitle.first().waitForVisible(Number(process.env.NAVIGATION_TIMEOUT) || 10000);
        CSReporter.info(`Logged into Outlook successfully!`);
    }

    public async selectInbox(inboxName: string = 'Inbox'){
        CSReporter.debug(`Selecting inbox: ${inboxName}`);
        await this.inboxTitle.first().waitForVisible();
        for(const inbox of await this.inboxTitle.all()){
            if(inbox.toLowerCase().includes(inboxName.toLowerCase())){
                await inbox.click();
                await this.emailListItem.first().waitForVisible();
                CSReporter.info(`Inbox "${inboxName}" selected`);
                return;
            }
        }
        throw new Error(`Inbox with name ${inboxName} not found`);
    }

    public async searchEmailBySubject(subject: string){
        CSReporter.debug(`Searching for email with subject: ${subject}`);
        await this.emailListItem.first().waitForVisible();
        const emailItems = await this.emailListItem.all();
        for(const email of emailItems){
            const emailText = await email.innerText();
            if(emailText.toLowerCase().includes(subject.toLowerCase())){
                await email.click();
                await this.messageBody.waitForVisible();
                CSReporter.info(`Email with subject "${subject}" found and opened`);
                return;
            }
        }
        throw new Error(`Email with subject ${subject} not found`);
    }
    
}