import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-home')
export class TCAHomePage extends CSBasePage {
    @CSGetElement({ 
        xpath: '//div[@class="trust-connect"]',
        description: 'home Page Header',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="homePageHeader"]',
        ]
    })
    public readonly homePageHeader!: CSWebElement;

    @CSGetElement({ 
        xpath: '//div[@class="col-9 pl-2_5"]',
        description: 'home Page Footer',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="homePageFooter"]',
        ]
    })
    public readonly homePageFooter!: CSWebElement;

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
    public readonly homePageSideBar!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[text()="Name"]/following-sibling::span',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="homePageUserNameDisplay"]',
        ]
    })
    public readonly homePageUserNameDisplay!: CSWebElement;    

    @CSGetElement({ 
        xpath: '//span[text()="Security Role"]/following-sibling::span', 
        description: 'home Page Role Display',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="homePageRoleDisplay"]',
        ]
    })
    public readonly homePageRoleDisplay!: CSWebElement; 

    @CSGetElement({ 
        xpath: '//*[text()="Email"]',
        description: 'home Page Email Display',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="homePageEmailDisplay"]',
        ]
    })
    public readonly homePageEmailDisplay!: CSWebElement; 

    @CSGetElement({ 
        xpath: '//span[text()="Security Role Description"]',
        description: 'home Page Role Description Display',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.form-control[autocomplete="homePageRoleDescriptionDisplay"]',
        ]
    })
    public readonly homePageRoleDescriptionDisplay!: CSWebElement; 

    @CSGetElement({ 
        css: '.api-pageHeader-app-name .logoutbtn',
        description: 'TCA Logout Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly logoutButton!: CSWebElement; 


    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Home Page elements initialized');

    }


    public async waitforPageReady(){
        await this.page.waitForLoadState('visible', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        await this.page.waitForTimeout(30000); // Wait for any potential page load animations or transitions
        await this.homePageHeader.waitForVisible(this.config.getNumber('NAVIGATION_TIMEOUT', 10000));
        await this.homePageFooter.waitForVisible(this.config.getNumber('NAVIGATION_TIMEOUT', 10000));
        await this.homePageSideBar.waitForVisible(this.config.getNumber('NAVIGATION_TIMEOUT', 10000));
        CSReporter.info('Trust Connect Admin Home Page loaded successfully');
    }

    /***
     * Clicks on the Logout button
     */
    public async clickLogoutButton(){
        CSReporter.debug("Clicking on the logout button.");
        await this.logoutButton.click();
        await this.logoutButton.waitForDetached();
        // Clear the cookies so we can login again
        
        await this.clearCookies();
        CSReporter.info("Logged out of Trust Connect Admin.");
    }

}