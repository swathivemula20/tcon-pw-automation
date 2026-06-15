import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCASelectTasks } from './TCASelectTasks';
import { TCATasks } from './TCATasks';

@CSPage('tca-requests')
export class TCARequestInformation extends CSBasePage {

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
        css: ".input-label:first-of-type label[for='txtinput']",
        description: 'BPM Instance ID Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly bpmInstanceIdTextLabel!: CSWebElement;

    @CSGetElement({ 
        xpath: '//input[@data-testid="bpm-request-number-input"]',
        description: 'BPM Instance ID Text Field',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.input-label:first-of-type #txtinput',
        ]
    })
    public readonly bpmInstanceIdTextField!: CSWebElement;

    @CSGetElement({ 
        css: ".input-label:last-of-type label[for='txtinput']",
        description: 'Business Key Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly businessKeyTextLabel!: CSWebElement;

    @CSGetElement({ 
        xpath: '//input[@data-testid="bpmBusinessKey"]',
        description: 'Business Key Text Field',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            'css:.input-label:last-of-type #txtinput',
        ]
    })
    public readonly businessKeyTextField!: CSWebElement;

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
            'css:.request-page-button button[data-testid="next-button"]',
        ]
    })
    public readonly nextButton!: CSWebElement;

    private readonly selectTasksPage!: TCASelectTasks;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin\'s Create Requests Page elements initialized');
    }

    public async waitForPageReady(){
        await this.page.waitForLoadState('domcontentloaded', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        await this.newRequestHeader.waitForVisible();
    }

    /***
     * Enters the BPM Instance ID into the corresponding text field
     * 
     * @param bpmInstanceId - The BPM Instance ID to enter
     */
    public async enterBPMInstanceId(bpmInstanceId: string): Promise<void> {
        await this.bpmInstanceIdTextField.fill(bpmInstanceId);
        await this.nextButton.waitForVisible();
        CSReporter.info(`Entered BPM Instance ID: ${bpmInstanceId}`);
    }

    /***
     * Enters the Business Key into the corresponding optional text field
     * 
     * @param businessKey - The Business Key to enter
     */
    public async enterBusinessKey(businessKey: string): Promise<void> {
        await this.businessKeyTextField.fill(businessKey);
        CSReporter.info(`Entered Business Key: ${businessKey}`);
    }

    /*** 
     * Clicks the Next button on the Request Information page and navigates to the Select Tasks page
     * 
     * @returns an instance of the TCASelectTasks page object for further interactions on that page
     */
    public async clickNextButton(): Promise<TCASelectTasks> {
        CSReporter.info("Clicking on the Next Button");
        await this.nextButton.click();
        CSReporter.debug("Clicked the button and waiting for the page to load.");
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        //Wait for potential navigation or page update after clicking Next
        const selectTasksPage = new TCASelectTasks();
        await selectTasksPage.waitForPageLoad();
        await selectTasksPage.waitForPageReady();
        CSReporter.pass('Navigated to Select Tasks page after clicking Next on Request Information page');
        return selectTasksPage;
    }

    public async clickBackButton(): Promise<void> {
        await this.backButton.click();
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        // Wait for potential navigation or page update after clicking Back
        await this.backButton.waitForDetached(); // Wait for the Back button to be removed from the DOM, indicating navigation
        CSReporter.info('Clicked Back button on Request Information page');
    }

    /*** 
     * Clicks the Next button on an existing request (where BPM Instance ID is already populated) and navigates to the Select Tasks page
        * This method is used in scenarios where the request information is pre-populated and we want to proceed without re-entering the BPM Instance ID
     */
    public async clickNextButtonOnExistingRequest(): Promise<TCATasks> {
        CSReporter.info("Clicking on the Next Button");
        await this.nextButton.click();
        CSReporter.debug("Clicked the button and waiting for the page to load.");
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        await this.page.waitForTimeout(3000); // TODO remove this Additional wait to ensure any dynamic content has loaded after navigation once we identify a better selector to verify page load

        const tasksPage = new TCATasks();
        await tasksPage.waitForPageLoad();
        await tasksPage.waitForPageReady();
        
        CSReporter.pass('Navigated to Select Tasks page after clicking Next on Request Information page');
        return tasksPage;
       
    } 
    
}