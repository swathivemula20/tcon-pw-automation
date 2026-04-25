import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCAAdminNews } from './adminModule/TCA_AdminNews';
import { TCARequestsPage } from './requestsModule/TCARequests';
import { TCAUsersPage } from './usersModule/TCAUsers';
import { TCACompaniesPage } from './companiesModule/TCACompanies';


@CSPage('tca-module-navigation')
export class TCAModuleNavigation extends CSBasePage {
    @CSGetElement({ 
        xpath: '//*[@href="/admin"]',
        description: 'Admin Module',
        waitForVisible: true, //: Todo - test whether we need the additional wait for visible or if the wait for clickable is sufficient on its own
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
         public readonly adminModule!: CSWebElement;

    @CSGetElement({ 
        xpath: '//*[@href="/requests"]',
        description: 'Requests Module',
        waitForVisible: true, //: Todo - test whether we need the additional wait for visible or if the wait for clickable is sufficient on its own
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
         public readonly requestsModule!: CSWebElement;

    @CSGetElement({ 
        xpath: '//*[@href="/companies"]',
        description: 'Companies Module',
        waitForVisible: true, //: Todo - test whether we need the additional wait for visible or if the wait for clickable is sufficient on its own
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
         public readonly companiesModule!: CSWebElement;

    @CSGetElement({ 
        xpath: '//*[@href="/users"]',
        description: 'Users Module',
        waitForVisible: true, //: Todo - test whether we need the additional wait for visible or if the wait for clickable is sufficient on its own
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
         public readonly usersModule!: CSWebElement;

    

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Home Page elements initialized');

    }

    public async waitForPageReady(){
        return this.adminModule.waitForVisible();
    }
    
    /**
     * Clicks on the Admin Button
     * @returns A new instance to interact with the Admin News Page after successful admin click
     */
    public async clickAdminButton() {
        await this.adminModule.waitForVisible();
        await this.adminModule.click();
        CSReporter.info(`Admin button clicked`);
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        const newPage = new TCAAdminNews();
        await newPage.waitForPageLoad();
        await newPage.waitForPageReady();
        CSReporter.pass('Navigated to Trust Connect Admin News Page');
        return newPage;
    }
    
    /**
     * Clicks on the Requests Button
     * @returns A new instance to interact with the Requests Page after successful admin click
     */
    public async clickRequestsButton() {
        await this.requestsModule.waitForVisible(); // Wait isn't enough so I had to put a second one in
        await this.requestsModule.click();
        CSReporter.info(`Requests button clicked`);
        const newPage = new TCARequestsPage();
        await newPage.waitForPageLoad();
        await newPage.waitForPageReady();
        CSReporter.pass('Navigated to Trust Connect Requests Page');
        return newPage;
    }

   /**
     * Clicks on the Users Button
     * @returns A new instance to interact with the Users Page after successful admin click
     */
    public async clickUsersButton() {
        await this.usersModule.waitForVisible();
        await this.usersModule.click();
        CSReporter.info(`Users button clicked`);
        const newPage = new TCAUsersPage();
        await newPage.waitForPageLoad();
        await newPage.waitForPageReady();
        CSReporter.pass('Navigated to Trust Connect Users Page');
        return newPage;
    }

    /**
     * Clicks on the Companies Button
     * @returns A new instance to interact with the Companies Page after successful admin click
     */
    public async clickCompaniesButton() {
        await this.companiesModule.click();
        CSReporter.info(`Companies button clicked`);
        const newPage = new TCACompaniesPage();
        await newPage.waitForPageLoad();
        await newPage.waitForPageReady();
        CSReporter.pass('Navigated to Trust Connect Companies Page');
        return newPage;
    }

}