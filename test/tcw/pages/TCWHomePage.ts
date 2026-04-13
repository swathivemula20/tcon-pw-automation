import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWInquiryPage } from './TCWInquiryPage';
import { Context } from '@computershare.cct/cs-playwright-test-framework/dist/bdd/CSBDDDecorators.js';

@CSPage('tcw-home')
export class TCWHomePage extends CSBasePage {

    @CSGetElement({ 
        css: '.tcon-www-header .logo-div .logo-img',
        description: 'Computershare Landing Logo',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    public readonly cpuLogo!: CSWebElement;

    @CSGetElement({ 
        css: '.trust-connect',
        description: 'TrustConnect Logo',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    public readonly trustConnectLogo!: CSWebElement;
    
    @CSGetElement({ 
        css: '.user-text span',
        description: 'Account Holder Full Name',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly fullNameText!: CSWebElement;

    @CSGetElement({ 
        css: '#logout-button',
        description: 'Logout Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
    })
    public readonly logoutButton!: CSWebElement;
    
    @CSGetElement({ 
        css: '.home-content-right h1',
        description: 'Resources Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public resourcesLabelText!: CSWebElement;
    
    @CSGetElement({ 
        css: '.home-content-right > .home-content-right-h2',
        description: 'Computershare Tech Support Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly techSupportLabel!: CSWebElement;
    
    @CSGetElement({ 
        css: '.email-phone span',
        description: 'Availability Info',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly availabilityText!: CSWebElement;
    
    @CSGetElement({ 
        css: '.email-phone .email-text',
        description: 'Tech support email Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly techSupportEmailLabel!: CSWebElement;
    
    @CSGetElement({ 
        css: '.email-phone div:last-of-type',
        description: 'Tech Support Phone Number Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly techSupportPhoneLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.home-content-right > a',
        description: 'Tech Support Help Link',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
    })
    public readonly techSupportHelpLink!: CSWebElement;
    
    @CSGetElement({ 
        css: '.inquiry-box .inquiry-box-title',
        description: 'Need help with inquiries Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly inquiriesLeadTextLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.inquiry-box .inquiry-link',
        description: 'Client Inquiries Link',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
    })
    public readonly clientInquiriesLink!: CSWebElement;
    
    @CSGetElement({ 
        css: '.home-content-right .rel-team-heading',
        description: 'Relationship Team Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly relationshipTeamLabel!: CSWebElement;
    
    @CSGetElement({ 
        css: '.tcon-www-footer .w-30',
        description: 'Copyright Text',
        waitForClickable: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly copyrightLabel!: CSWebElement;
    
    @CSGetElement({ 
        css: '.tcon-www-footer .privacy-statement',
        description: 'Privacy Statement Link',
        waitForClickable: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly privacyStatementLink!: CSWebElement;
    
    @CSGetElement({ 
        css: '.tcon-www-footer .terms-conditions',
        description: 'Terms and Conditions Link',
        waitForClickable: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly termsConditionsLink!: CSWebElement;
     

    // Relationship Team Member Selectors
    private readonly relationshipMemberRoot: string = ".rel-team-section";
    private readonly relationshipMemberName: string = ".rel-team-details .rel-team-name";
    private readonly relationshipMemberPhone: string = ".rel-team-details .email-phone:nth-of-type(2)";
    private readonly relationshipMemberEmail: string = ".rel-team-details .email-phone:last-of-type";
    
    // Application Card Selectors
    private readonly applicationCardsRoot: string = '.account-info-card';
    private readonly applicationCardIcon: string = '.account-img';
    private readonly applicationCardTitleText: string = '.account-info-grid-text2';
    private readonly applicationCardCategoryText: string = '.account-info-grid-text1';
    private readonly applicationCardDescriptionText: string = '.account-info-grid-text3';
    private readonly applicationCardOpenButton: string = '.account-open-btn';


    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Home Page elements initialized');
    }

    /**
     * Checks that the Home Page is ready for interaction
     * @returns True if the page was ready for interactions
     */
    public async waitForPageReady(){
        return this.cpuLogo.waitForVisible();
    }

    /** 
     * @returns A list of strings containing all relationship team members info
     */
    public async getAllRelationshipTeamMembersInfo() {
        const teamMembersInfo: string[] = [];
        // create logic to collect all relationship team members info
        for (const member of await this.page.locator(this.relationshipMemberRoot).all()) {
            const name = await member.locator(this.relationshipMemberName).innerText();
            const phone = await member.locator(this.relationshipMemberPhone).innerText();
            const email = await member.locator(this.relationshipMemberEmail).innerText();
            teamMembersInfo.push(name, phone, email);
        }
        // return it as a list of strings
        return teamMembersInfo;
    }

    /**
     * @returns A list of strings containing all application card text
     */
    public async getAllApplicationCardText() {
        const cardsInfo: string[] = [];
        // create logic to collect all application card text
        for (const card of await this.page.locator(this.applicationCardsRoot).all()) {
            const category = await card.locator(this.applicationCardCategoryText).innerText();
            const title = await card.locator(this.applicationCardTitleText).innerText();
            const description = await card.locator(this.applicationCardDescriptionText).innerText();
            cardsInfo.push(category, title, description);
        }
        // return it as a list of string[]    
        return cardsInfo;
    }

    public async clickSubmitLink(){ 
        await this.clientInquiriesLink.waitForVisible();
       //  await this.clientInquiriesLink.click(); // TODO restore this when we better understand why clicking the link from the home page does not find  new tab that opened
          await this.page.goto('https://www-trustconnect-sit.apps.wata-sit-cct-01.americas.cshare.net/clientInquiry', { 
            timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000),
            waitUntil: 'domcontentloaded'
        });

        const newPage = new TCWInquiryPage();
        await newPage.waitForPageLoad();
        await newPage.submitInquiryPagesDisplayed();
        CSReporter.pass('Navigated to Client Inquiries Page');
        return newPage;
    }

    
    public async verifyNewSentenceExists(sentence: string){
        const timeout = this.config.getNumber('EXPECT_TIMEOUT', 10000);
        return await this.page.locator(`//span[contains(text(),"${sentence}")]`).isVisible({ timeout }); // Once I have the table class finished, we should update this to use that instead of searching this way. Prevents catching a duplicate data on the screen.
    }

    public async verifyNewParagraphExists(paragraph: string){
        const timeout = this.config.getNumber('EXPECT_TIMEOUT', 10000);
        return await this.page.locator(`//span[contains(text(),"${paragraph}")]`).isVisible({ timeout });
    }

 /**
     * Verifies that the given document option is visible in the help content section
     * @param sentence Verify the Content Title with the given sentence is visible in the help content section
     */
     public async verifyHelpContentTitleExists(sentence: string){
        await this.page.waitForTimeout(3000); 
        console.log('Verifying Help Content Title exists with sentence: ' + sentence);
       //const timeout = this.config.getNumber('EXPECT_TIMEOUT', 10000);
       const pagePromise = context.waitForEvent('page');
       await
      console.log(await this.page.locator(`//*[contains(text(),"${sentence}")]`).textContent());
        return this.page.locator(`//*[contains(text(),"${sentence}")]`).isVisible();
     }

    public async verifyHelpContentDescriptionExists(paragraph: string){
        await this.page.waitForTimeout(3000); // Adding a wait here as sometimes the description takes a bit longer to appear after the title is visible, we can optimize this later with better synchronization if needed
        const timeout = this.config.getNumber('EXPECT_TIMEOUT', 10000);
        return this.page.locator(`//*[contains(text(),"${paragraph}")]`).isVisible({ timeout });
    }

       public async verifyHelpContentTitleNotExists(sentence: string){
        const timeout = this.config.getNumber('EXPECT_TIMEOUT', 10000);
        return await this.page.locator(`//*[contains(text(),"${sentence}")]`).isHidden({ timeout });
     }

    public async verifyHelpContentDescriptionNotExists(paragraph: string){
        const timeout = this.config.getNumber('EXPECT_TIMEOUT', 10000);
        return await this.page.locator(`//*[contains(text(),"${paragraph}")]`).isHidden({ timeout });
    }
    
    public async clickHelpLink(){
        await this.techSupportHelpLink.click();
        //await this.page.waitForLoadState('domcontentloaded', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        CSReporter.pass('Tech Support Help Link clicked successfully');
    }

    public async clickTCWLogoutButton(){ 
        await this.logoutButton.click();
        CSReporter.pass('TCW Logout Button clicked successfully');
    }
   
}