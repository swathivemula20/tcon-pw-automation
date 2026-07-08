import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCASelectTasks } from './TCASelectTasks';
import { TCARequestReview } from './TCARequestReview';
import { CompanyInfoCard } from './cards/CompanyInfoCard';
import { AddDealsCard } from './cards/AddDealsCard';
import { AddUsersCard } from './cards/AddUsersCard';
import { RemoveDealsCard } from './cards/RemoveDealsCard';
import { ModifyUserCard } from './cards/ModifyUserCard';

@CSPage('tca-request-tasks')
export class TCATasks extends CSBasePage {

    @CSGetElement({ 
        css: '.ctsjv-step:nth-of-type(3)',
        description: 'Active Step Icon',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly activeStepIcon!: CSWebElement;

    @CSGetElement({ 
        css: '.ctsjv-section__icon-toggle',
        description: 'Checking if an expand exists',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly anyExpand!: CSWebElement;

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
        xpath: '//div[text()="Edit"]',
        description: 'Edit Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly editButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//button[@data-testid="next-button"]',
        description: 'Next Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.request-page-button button[data-testid="next-button"]',
        ]
    })
    public readonly nextButton!: CSWebElement;

    @CSGetElement({
        xpath: "//*[@aria-label='Expand Add Company']",
        description: 'Add Company Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandAddCompany!: CSWebElement;

    
    @CSGetElement({
        xpath: "//*[@aria-label='Expand Modify Company']",
        description: 'Modify Company Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandModifyCompany!: CSWebElement;

     @CSGetElement({
        xpath: "//*[@aria-label='Expand Remove Company Deals']",
        description: 'Remove Company Deals Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandRemoveCompanyDeals!: CSWebElement;

    @CSGetElement({
        xpath: "//*[@aria-label='Expand Add Company Deals']",
        description: 'Add Company Deals Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandAddDeals!: CSWebElement;

   
    @CSGetElement({
        xpath: "//*[@aria-label='Expand Add Users']",
        description: 'Add Users Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly expandAddUsers!: CSWebElement;

    @CSGetElement({
        xpath: "//*[@aria-label='Expand Modify Users']",
        description: 'Modify Users Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            "xpath://div[normalize-space()='Modify Users']/preceding-sibling::*[1]",
            "xpath://div[normalize-space()='Modify Users']/ancestor::*[self::button or self::div][1]"
        ]
    })
    public readonly expandModifyUsers!: CSWebElement;

	private readonly expandSectionRootBy: string = ".ctsjv-section:focus-within";

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Requests\'s Tasks Page elements initialized');
    }

    public async waitForPageReady(){
        await this.anyExpand.first().waitForVisible();
    }
    
    /***
     * Clicks the Back button and navigates back to the Request Information page
     */
    public async clickBackButton(): Promise<void> {
        await this.backButton.click();
        // Wait for potential navigation or page update after clicking Back
        const selectTasks = new TCASelectTasks();
        await selectTasks.waitForPageLoad();
        await selectTasks.waitForPageReady();
        CSReporter.info('Navigated back to Select Tasks page after clicking Back on Tasks page');
    }     

    /*** 
     * Clicks the Next buttonand navigates to the Review page
     * 
     * @returns an instance of the TCARequestReview page object for further interactions on that page
     */
    public async clickNextButton(): Promise<TCARequestReview> {
        await this.page.waitForTimeout(1000); // TODO remove this Additional wait to ensure any dynamic content has loaded after navigation once we identify a better selector to verify page load
        await this.nextButton.waitForVisible();
        await this.nextButton.click();
        // Wait for potential navigation or page update after clicking Next
        const newPage = new TCARequestReview();
        await newPage.waitForPageLoad();
        await newPage.waitForPageReady();
        CSReporter.debug('Navigated to Review page after clicking Next on Tasks page');
        return newPage;
    }

    /***    
     * Expands the Add Company section
     * @returns an instance of the CompanyInfoCard page object for interactions with the card after expanding the section
     */
    public async clickExpandAddCompany(): Promise<CompanyInfoCard>{
        await this.expandAddCompany.click();
        CSReporter.info('Clicked on Expand Add Company to expand the section');
        const companyInfoCard = new CompanyInfoCard();
        await companyInfoCard.waitForPageLoad();   
        await companyInfoCard.waitForPageReady();
        return companyInfoCard;
    }

    
    /***    
     * Expands the Modify Company section
     * @returns an instance of the CompanyInfoCard page object for interactions with the card after expanding the section
     */
    public async clickExpandModifyCompany(): Promise<CompanyInfoCard>{
        await this.expandModifyCompany.click();
        CSReporter.info('Clicked on Expand Modify Company to expand the section');
        const companyInfoCard = new CompanyInfoCard();
        await companyInfoCard.waitForPageLoad();   
        await companyInfoCard.waitForPageReady();
        return companyInfoCard;
    }

    /***    
     * Expands the Add Deals section
     * @returns an instance of the AddDealsCard page object for interactions with the card after expanding the section
     */
    public async clickExpandAddDeals(): Promise<AddDealsCard>{
        await this.expandAddDeals.click();
        CSReporter.info('Clicked on Expand Add Company Deals to expand the section');
        const newCard = new AddDealsCard();
        await newCard.waitForPageLoad(); 
        await newCard.waitForPageReady();  
        return newCard;
    }

    /***    
     * Expands the Remove Deals section
     * @returns an instance of the RemoveDealsCard page object for interactions with the card after expanding the section
     */
    public async clickExpandRemoveDeals(): Promise<RemoveDealsCard>{
        await this.expandRemoveCompanyDeals.click();
        CSReporter.info('Clicked on Expand Remove Company Deals to expand the section');
        const removeDealsCard = new RemoveDealsCard();
        await removeDealsCard.waitForPageLoad();   
        return removeDealsCard;
        }

    /***    
     * Expands the Add Users section
     * @returns an instance of the AddUsersCard page object for interactions with the card after expanding the section
     */
    public async clickExpandAddUsers(): Promise<AddUsersCard>{
        await this.expandAddUsers.click();
        CSReporter.info('Clicked on Expand Add Users to expand the section');
        const newCard = new AddUsersCard();
        await newCard.waitForPageLoad(); 
        await newCard.waitForPageReady();  
        return newCard;

    }

    /***
     * Expands the Modify Users section.
     * @returns an instance of the ModifyUserCard page object for interactions with the card after expanding the section
     */
    public async clickExpandModifyUsers(): Promise<ModifyUserCard>{
        await this.expandModifyUsers.click();
        CSReporter.info('Clicked on Expand Modify Users to expand the section');
        const newCard = new ModifyUserCard();
        await newCard.waitForPageLoad();
        return newCard;
    }

    /***    
     * Expands the Edit Deals section
     * @returns an instance of the AddDealsCard page object for interactions with the card after expanding the section
     */

     public async clickEditButtonOnDeals(): Promise<AddDealsCard> {
        await this.editButton.click();
        // Wait for potential navigation or page update after clicking Edit
        const newPage = new AddDealsCard();
        await newPage.waitForPageLoad();
        await newPage.waitForPageReady();
        CSReporter.debug('Navigated to Edit Deals section after clicking Edit on Tasks page');
        return newPage;
    }

    
   
}