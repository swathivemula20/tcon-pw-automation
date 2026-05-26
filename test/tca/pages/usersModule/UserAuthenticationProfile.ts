import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-user-authentication-profile')
export class UserAuthenticationProfile extends CSBasePage {
    @CSGetElement({ 
        css: '.name-text.context-text',
        description: 'User Authentication Profile Page Header',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly usersPageHeader!: CSWebElement;

    @CSGetElement({ 
        css: '.api-grid-box.content-text',
        description: 'User Profile Details Header',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly profileDetailsHeader!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-tab__pane-content--active .ctsjv-row:first-of-type > div > button',
        description: 'Unlock User Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly unlockUserButton!: CSWebElement;

    @CSGetElement({ 
        css: '.data-text[data-testid="authentication-id"]',
        description: 'Created Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly createdLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.data-text[data-testid="authentication-id"] + .data-id',
        description: 'Created Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly createdText!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row:nth-of-type(3) div:first-of-type .data-text',
        description: 'Registered Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly RegisteredLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.data-value[data-testid="authentication-register-value"]',
        description: 'Registered Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly RegisteredText!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row:nth-of-type(3) div:last-of-type .data-text',
        description: 'Registration Date Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly RegistrationDateLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.data-value[data-testid="authentication-date-value"]',
        description: 'Registration Date Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly RegistrationDateText!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row:nth-of-type(4) div:first-of-type .data-text',
        description: 'IdP Status Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly IdPStatusLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.data-value[data-testid="authentication-status-value"]',
        description: 'IdP Status Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly IdPStatusText!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row:nth-of-type(4) div:last-of-type .data-text',
        description: 'last Status Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly lastStatusLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.data-value[data-testid="authentication-last-status-value"]',
        description: 'last Status Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly lastStatusText!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row:nth-of-type(5) div:first-of-type .data-text',
        description: 'User ID Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly userIdLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.data-value[data-testid="authentication-user-id"]',
        description: 'User ID Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly userIdText!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row:nth-of-type(5) div:last-of-type .data-text',
        description: 'Password Changed Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly passwordChangedLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.data-value[data-testid="authentication-password"]',
        description: 'Password Changed Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly passwordChangedText!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row:nth-of-type(5) + .data-text',
        description: 'Last Login Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly lastLoginLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.data-value[data-testid="authentication-login"]',
        description: 'Last Login Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly lastLoginText!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-tab__pane-content--active .ctsjv-row:nth-of-type(3) > div > button',
        description: 'Resend Invite Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly resendInviteButton!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-tab__pane-content--active .ctsjv-row:nth-of-type(4) > div > button',
        description: 'Suspend User Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly suspendUserButton!: CSWebElement;

    @CSGetElement({ 
        css: '.content-text[data-testid="authentication-User-details"]',
        description: 'User Details Header',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly userDetailsHeader!: CSWebElement;

    @CSGetElement({ 
        css: '.row div:first-of-type .data-text',
        description: 'First Name Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly firstNameLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.data-value[data-testid="authentication-first-name"]',
        description: 'First Name Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly firstNameText!: CSWebElement;

    @CSGetElement({ 
        css: '.row div:nth-of-type(2) .data-textt',
        description: 'Last Name Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly lastNameLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.data-value[data-testid="authentication-last-name"]',
        description: 'Last Name Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly lastNameText!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row .spacing > .data-text:first-of-type',
        description: 'Mobile Phone Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly mobilePhoneLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.data-value[data-testid="authentication-phone"]',
        description: 'Mobile Phone Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly mobilePhoneText!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-row .spacing > .data-text:last-of-type',
        description: 'Email Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly emailLabel!: CSWebElement;

    @CSGetElement({ 
        css: '.data-value[data-testid="authentication-email"]',
        description: 'Email Text',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly emailText!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Users Authentication Profile Page elements initialized');
    }

    async waitForPageReady() {
        await this.usersPageHeader.waitForVisible();
    }
}