import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-requests')
export class TCASelectTasks extends CSBasePage {

    @CSGetElement({ 
        css: ".ctsjv-step--active .ctsjv-step-container__visual-inner-step",
        description: 'Active Request Information Icon',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestInformationActiveIcon!: CSWebElement;

    @CSGetElement({ 
        xpath: '//div[@data-testid="new-request"]',
        description: 'New Request Header',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.main-body .name-text',
        ]
    })
    public readonly newRequestHeader!: CSWebElement;

    @CSGetElement({ 
        xpath: '//button[@data-testid="back-button"]',
        description: 'Back Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:a[href="/requests"]',
        ]
    })
    public readonly backButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//button[@data-testid="next-button"]',
        description: 'Next Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.request-page-button button:last-of-type',
        ]
    })
    public readonly nextButton!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin\'s Create Requests Page elements initialized');
    }

    public async waitForPageReady(){
        await this.newRequestHeader.waitForVisible();
    }

    
}