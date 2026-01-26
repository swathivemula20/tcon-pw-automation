import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tcw-home')
export class TCAHomePage extends CSBasePage {
    @CSGetElement({ 
        xpath: '//div[@class="trust-connect"]',
        description: 'home Page Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="homePageHeader"]',
        ]
    })
        private readonly homePageHeader!: CSWebElement;

    @CSGetElement({ 
        xpath: '//div[@class="trust-connect"]',
        description: 'home Page Footer',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="homePageFooter"]',
        ]
    })
    private readonly homePageFooter!: CSWebElement;

    @CSGetElement({ 
        xpath: '//div[@id="ctsjvNavigatorBody"]',
        description: 'home Page SideBar',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="homePageSideBar"]',
        ]
    })
    private readonly homePageSideBar!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[text()="CCT_TEST CPUTEST14"]', // TODO update selector to be universal
        description: 'home Page UserName Display',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="homePageUserNameDisplay"]',
        ]
    })
    private readonly homePageUserNameDisplay!: CSWebElement;    

    @CSGetElement({ 
        xpath: '//span[text()="ROLE:TCONAPPADMIN:BUSINESS_SUPER_USER"]', // TODO update selector to be universal
        description: 'home Page Role Display',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="homePageRoleDisplay"]',
        ]
    })
    private readonly homePageRoleDisplay!: CSWebElement; 

    @CSGetElement({ 
        xpath: '//*[text()="Email"]', // TODO update selector to be universal
        description: 'home Page Email Display',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="homePageEmailDisplay"]',
        ]
    })
    private readonly homePageEmailDisplay!: CSWebElement; 

    @CSGetElement({ 
        xpath: '//span[text()="Security Role Description"]', // TODO update selector to be universal
        description: 'home Page Role Description Display',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="homePageRoleDescriptionDisplay"]',
        ]
    })
    private readonly homePageRoleDescriptionDisplay!: CSWebElement; 


    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Home Page elements initialized');

    }
    public async waitForPageReady(){
        return this.homePageHeader.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

}