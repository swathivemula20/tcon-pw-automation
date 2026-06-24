import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSTableUtility } from '../utilities/CTSTableUtility';

@CSPage('tca-user-details')
export class UserDetails extends CSBasePage {
    getUserTrustAccountStatus(): any {
        throw new Error("Method not implemented.");
    }
    
    @CSGetElement({ 
        css: '.name-text',
        description: 'User Detail Page Header',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly usersPageHeader!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-tabs__nav-list button[role="tab"]:first-child',
        description: 'User Detail Tab Button',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly userDetailsTabButton!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-tabs__nav-list button[role="tab"]:nth-child(2)',
        description: 'Authentication Profile Tab Button',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly authenticationProfileTabButton!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-tabs__nav-list button[role="tab"]:nth-child(3)',
        description: 'Deals Tab Button',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly dealsTabButton!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-tabs__nav-list button[role="tab"]:nth-child(4)',
        description: 'Trust Accounts Tab Button',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly trustAccountsTabButton!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-tabs__nav-list button[role="tab"]:nth-child(5)',
        description: 'Requests Tab Button',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestsTabButton!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-tabs__nav-list button[role="tab"]:nth-child(6)', // TODO: update this to last-child once the Servicer Codes update is pushed
        description: 'Relationship Managers Tab Button',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly relationshipManagersTabButton!: CSWebElement;

    @CSGetElement({ 
        css: '.company.content-text',
        description: 'User Information Header',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly userInformationHeader!: CSWebElement;

    @CSGetElement({ 
        css: '.user-text[data-testid="user-id"]',
        description: 'Username Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly usernameLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.user-value[data-testid="user-id-value"]',
        description: 'Username Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly usernameValue!: CSWebElement;

    @CSGetElement({ 
        css: '.user-text:nth-of-type(2)',
        description: 'Name Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly nameLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.user-value[data-testid="user-name-value"]',
        description: 'Name Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly nameValue!: CSWebElement;

    @CSGetElement({ 
        css: '.user-text:nth-of-type(3)',
        description: 'Email Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly emailLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.user-value[data-testid="user-email-value"]',
        description: 'Email Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly emailValue!: CSWebElement;

    @CSGetElement({ 
        css: '.user-text:nth-of-type(4)',
        description: 'Primary Phone Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly primaryPhoneLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.user-value[data-testid="user-primary-phone-value"]',
        description: 'Primary Phone Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly primaryPhoneValue!: CSWebElement;

    @CSGetElement({ 
        css: '.user-text:nth-of-type(5)',
        description: 'Mobile Phone Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly mobilePhoneLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.user-value[data-testid="user-mobile-phone-value"]',
        description: 'Mobile Phone Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly mobilePhoneValue!: CSWebElement;

    @CSGetElement({ 
        css: '.user-text:nth-of-type(6)',
        description: 'Terms Accepted Date Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly termsAcceptedDateLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.user-value[data-testid="user-terms-accepted-date--value"]',
        description: 'Terms Accepted Date Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly termsAcceptedDateValue!: CSWebElement;

    @CSGetElement({ 
        css: '.user-text:nth-of-type(7)',
        description: 'Exists in IdP Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly existsInIdPLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.user-value[data-testid="user-exits-in-okta-value"]',
        description: 'Exists in IdP Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly existsInIdPValue!: CSWebElement;

    @CSGetElement({ 
        css: '.user-text:nth-of-type(8)',
        description: 'TrustConnect Company Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly trustConnectCompanyLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.user-value[data-testid="user-tc-company-value"]',
        description: 'TrustConnect Company Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly trustConnectCompanyValue!: CSWebElement;

    @CSGetElement({ 
        css: '.user-text:last-of-type',
        description: 'TrustConnect Company Code Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly trustConnectCompanyCodeLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.user-value[data-testid="user-tc-company-code-value"]',
        description: 'TrustConnect Company Code Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly trustConnectCompanyCodeValue!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-tabs-pane .ctsjv-button',
        description: 'Change Company Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly changeCompanyButton!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row:first-of-type > .content-text[data-testid="trust-connect-services"]',
        description: 'Activity Log Header',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly activityLogHeader!: CSWebElement;

    @CSGetElement({ 
        css: '.activity-logs > .activity-row:first-of-type .activity-label',
        description: 'Created Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly createdLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.activity-logs > .activity-row:first-of-type .activity-value',
        description: 'Created Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly createdValue!: CSWebElement;

    @CSGetElement({ 
        css: '.activity-logs > .activity-row:nth-of-type(2) .activity-label',
        description: 'Last Updated Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly lastUpdatedLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.activity-logs > .activity-row:nth-of-type(2) .activity-value',
        description: 'Last Updated Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly lastUpdatedValue!: CSWebElement;

    @CSGetElement({ 
        css: '.activity-logs > .activity-row:last-of-type .activity-label',
        description: 'Approved Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvedLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.activity-logs > .activity-row:last-of-type .activity-value',
        description: 'Approved Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvedValue!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row:last-of-type > .content-text[data-testid="trust-connect-services"]',
        description: 'Application Access Header',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly applicationAccessHeader!: CSWebElement;

    private readonly tableUtility: CTSTableUtility = new CTSTableUtility();      

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Users Module User Details Page elements initialized');
    }

    async waitForPageReady() {
        await this.userInformationHeader.waitForVisible();
    }

    // TODO - add methods to validate user details information, activity log and application access tables

    /**
     * Checks that the table is ready for interaction and returns the table utility object to interact with it
     * @returns A CTSTableUtility object to interact with
     */
    public async getAppAccessTable(): Promise<CTSTableUtility> {
        await this.tableUtility.waitOneSecond();
        await this.tableUtility.waitForPageReady();
        return this.tableUtility;
    }
    // TODO - add method to validate change company functionality
    // TODO - add method to navigate to the User Details Page from the tab button
    // TODO - add method to navigate to the Authentication Profile, Deals, Trust Accounts, Requests, and Relationship Managers tabs

 // Method to get the application access status of the company from the search results
    public async getUserApplicationAccessStatus(): Promise<string[]> {
        await this.page.locator("//tr[1]//td[2]").waitFor({ state: 'visible', timeout: Number(process.env.EXPECT_TIMEOUT) || 10000 });
        const columnData = await this.tableUtility.getColumnData(2);
        return columnData; // Returning the entire column data
    } 

    // Method to get the company date from the search results
    public async getUserGrantedDate(): Promise<string[]> {
            await this.page.locator("//tr[1]//td[3]").waitFor({ state: 'visible', timeout: Number(process.env.EXPECT_TIMEOUT) || 10000 });
            const columnData = await this.tableUtility.getColumnData(3);
        return columnData; // Returning the entire column data
    }



}



