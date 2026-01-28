import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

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
        css: '.home-content-right a[href="/help"]',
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
        css: '.rel-team-details .rel-team-name',
        description: 'Relationship Team Member Name',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly relationshipMemberRoot!: CSWebElement;
    
    @CSGetElement({ 
        css: '.rel-team-details .rel-team-name',
        description: 'Relationship Team Member Name',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly relationshipMemberName!: CSWebElement;
    
    @CSGetElement({ 
        css: '.rel-team-details .email-phone:nth-of-type(2)',
        description: 'Relationship Team Member Phone Number',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly relationshipMemberPhone!: CSWebElement;
    
    @CSGetElement({ 
        css: '.rel-team-details .email-phone:last-of-type',
        description: 'Relationship Team Member Email Address Link',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly relationshipMemberEmail!: CSWebElement;
    
    @CSGetElement({ 
        css: '.account-info-card',
        description: 'Application Card Root',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly applicationCardRoot!: CSWebElement;
    
    @CSGetElement({ 
        css: '.account-img',
        description: 'Application Card Icon',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly applicationCardIcon!: CSWebElement;
    
    @CSGetElement({ 
        css: '.account-info-grid-text1',
        description: 'Application Card Category',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly applicationCardCategoryText!: CSWebElement;
    
    @CSGetElement({ 
        css: '.account-info-grid-text2',
        description: 'Application Card Title',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly applicationCardTitleText!: CSWebElement;
    
    @CSGetElement({ 
        css: '.account-info-grid-text3',
        description: 'Application Card Description Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly applicationCardDescriptionText!: CSWebElement;
    
    @CSGetElement({ 
        css: '.account-open-btn',
        description: 'Application Card Open Button',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.account-open-div a'
        ]
    })
    public readonly applicationCardOpenButton!: CSWebElement;
    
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



    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Home Page elements initialized');
    }

    /**
     * Checks that the Home Page is ready for interaction
     * @returns True if the page was ready for interactions
     */
    public async waitForPageReady(){
        return this.cpuLogo.isPresentWithTimeout(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

    /** 
     * @returns A list of strings containing all relationship team members info
     */
    public async getAllRelationshipTeamMembersInfo() {
        const teamMembersInfo: string[][] = [];
        // create logic to collect all relationship team members info
        const teamMembers = await this.page.locator((await this.relationshipMemberRoot.getLocatorInfo()).selectorValue).all();
        for (const member of teamMembers) {
            const name = await member.locator(this.relationshipMemberName).innerText();
            const phone = await member.locator(this.relationshipMemberPhone).innerText();
            const email = await member.locator(this.relationshipMemberEmail).innerText();
            teamMembersInfo.push([name, phone, email]);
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
        const applicationCards = await this.page.$$(this.applicationCardRoot);
        for (const card of applicationCards) {
            const category = await card.locator(this.applicationCardCategoryText).innerText();
            const title = await card.locator(this.applicationCardTitleText).innerText();
            const description = await card.locator(this.applicationCardDescriptionText).innerText();
            cardsInfo.push(category, title, description);
        }
        // return it as a list of string[]    
        return cardsInfo;
    }
}