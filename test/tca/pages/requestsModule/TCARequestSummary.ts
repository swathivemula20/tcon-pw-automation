import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { ReviewSummaryCard } from './cards/ReviewSummaryCard';

@CSPage('tca-request-summary')
export class TCARequestSummary extends CSBasePage {

    @CSGetElement({ 
        css: '.request-heading .name-text',
        description: 'Request ID Title',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestIDTitle!: CSWebElement;

    

      @CSGetElement({ 
        xpath: '//div[text()="Company Name"]/following-sibling::div',
        description: 'Request Information Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly companyName!: CSWebElement;

    @CSGetElement({ 
        css: '.request-heading .name-text',
        description: 'Request Information Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestInformationLabel!: CSWebElement;


    @CSGetElement({ 
        css: 'div[class="companyFullName-header pb-2rem"]>>nth=0',
        description: 'Request Company Name',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestCompanyName!: CSWebElement;


    @CSGetElement({ 
        css: 'div[class="companyFullName-header rev-row"]>>nth=0',
        description: 'Approval Request Information Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalRequestInformationLabel!: CSWebElement;


    @CSGetElement({
        css: ".request-info-div .ctsjv-row:nth-of-type(2) .rev-label",
        description: 'TCA Request ID Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly tcaRequestIDLabel!: CSWebElement;

    @CSGetElement({
        css: ".request-info-div .ctsjv-row:nth-of-type(2) .rev-value",
        description: 'TCA Request ID Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly tcaRequestIDValue!: CSWebElement;

    @CSGetElement({
        css: ".request-info-div .ctsjv-row:nth-of-type(3) .rev-label",
        description: 'BPM Instance ID Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly bpmInstanceIDLabel!: CSWebElement;

    @CSGetElement({
        css: ".request-info-div .ctsjv-row:nth-of-type(3) .rev-value",
        description: 'BPM Instance ID Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly bpmInstanceIDValue!: CSWebElement;

    @CSGetElement({
        css: ".request-info-div .ctsjv-row:last-of-type .rev-label",
        description: 'Business Key Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly businessKeyLabel!: CSWebElement;

    @CSGetElement({
        css: ".request-info-div .ctsjv-row:last-of-type .rev-value",
        description: 'Business Key Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly businessKeyValue!: CSWebElement;

    @CSGetElement({ 
        css: '.activity-log-div .companyFullName-header',
        description: 'Activity Log Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly activityLogLabel!: CSWebElement;

    @CSGetElement({
        css: ".activity-log-div .ctsjv-row:nth-of-type(2) .rev-label",
        description: 'Created By Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly createdLabel!: CSWebElement;

    @CSGetElement({
        css: ".activity-log-div .ctsjv-row:nth-of-type(2) .rev-value",
        description: 'Created Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly createdValue!: CSWebElement;

    @CSGetElement({
        css: ".activity-log-div .ctsjv-row:last-of-type .rev-label",
        description: 'Submitted Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly submittedLabel!: CSWebElement;

    @CSGetElement({
        css: ".activity-log-div .ctsjv-row:last-of-type .rev-value",
        description: 'Submitted Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly submittedValue!: CSWebElement;

    @CSGetElement({
        css: ".request-hr+.status-text",
        description: 'Request Status Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestStatusLabel!: CSWebElement;

    @CSGetElement({
        css: ".request-status-card:nth-of-type(3) .status-radio-btn",
        description: 'Request Approved Radio Button',
        waitForVisible: true,   
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestApprovedRadioButton!: CSWebElement;

    @CSGetElement({
        css: ".request-status-card:nth-of-type(3) .status-text",
        description: 'Request Approved Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestApprovedLabel!: CSWebElement;

    @CSGetElement({
        css: ".request-status-card:nth-of-type(3) .status-text-desc",
        description: 'Request Approved Description',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestApprovedDescription!: CSWebElement;

    @CSGetElement({
        css: ".request-status-card:nth-of-type(4) .status-radio-btn",
        description: 'Request Needs Correction Radio Button',
        waitForVisible: true,   
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestNeedCorrectionRadioButton!: CSWebElement;

    @CSGetElement({
        css: ".request-status-card:nth-of-type(4) .status-text",
        description: 'Request Needs Correction Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestNeedCorrectionLabel!: CSWebElement;

    @CSGetElement({
        css: ".request-status-card:nth-of-type(4) .status-text-desc",
        description: 'Request Needs Correction Description',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestNeedCorrectionDescription!: CSWebElement;

    @CSGetElement({
        css: ".request-status-card:nth-of-type(5) .status-radio-btn",
        description: 'Request Cancel Radio Button',
        waitForVisible: true,   
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestCancelRadioButton!: CSWebElement;

    @CSGetElement({
        css: ".request-status-card:nth-of-type(5) .status-text",
        description: 'Request Cancel Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestCancelLabel!: CSWebElement;

    @CSGetElement({
        css: ".request-status-card:nth-of-type(5) .status-text-desc",
        description: 'Request Cancel Description',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestCancelDescription!: CSWebElement;

    @CSGetElement({
        css: "button[data-testid='submit-request-button']",
        description: 'Update Status Button',
        waitForVisible: true,   
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly updateStatusButton!: CSWebElement;

    @CSGetElement({
        css: "button[data-testid='submit-request-button']",
        description: 'Save Button',
        waitForVisible: true,   
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly saveButton!: CSWebElement;

    @CSGetElement({
        css: "button[data-testid='back-button']",
        description: 'Back Button',
        waitForVisible: true,   
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly backButton!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-message-box__content .ctsjv-panel__footer .ctsjv-button--primary",
        description: 'Confirmation OK Button',
        waitForVisible: true,   
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly confirmOkButton!: CSWebElement; // TODO We should add the selectors for the popup so we can make sure they match up with expectations in the future

    @CSGetElement({
        css: ".ctsjv-message-box__content .ctsjv-panel__footer .ctsjv-button--simple",
        description: 'Confirmation Cancel Button',
        waitForVisible: true,   
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly cancelPopupButton!: CSWebElement;

    private readonly requestAccordianRoot: string = ".tc-accordion-section";
    private readonly requestDetailTitle: string = ".tc-accordion span";

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Requests\'s Review Page elements initialized');
    }

    public async waitForPageReady(){
        await this.requestIDTitle.waitForVisible();
    }

    /***
     * Return a summary card containing some of the edited data.
     * @param title The name of the card to verify
     * @returns a ReviewSummaryCard to interact with to get that information.
     */
    public async getReviewSummaryCard(title:string): Promise<ReviewSummaryCard>{
        CSReporter.info(`Looking for Review Summary Card with title: ${title}`);
        for(const card of await this.page.locator(this.requestAccordianRoot).all()){
            const cardTitle = await card.locator(this.requestDetailTitle).innerText();
            CSReporter.debug(`Check that ${cardTitle} matches with ${title}...`)
            if(cardTitle === title){
                const reviewSummaryCard = new ReviewSummaryCard(card.locator(".tc-accordion-content"));
                await reviewSummaryCard.waitForPageLoad();
                await reviewSummaryCard.waitForPageReady();
                CSReporter.pass(`Located Review Summary Card with title: ${title}`);
                return reviewSummaryCard;
            }
        }
        throw new Error(`Review Summary Card with title: ${title} not found`);
    }

    /***
     * Clicks on the Update Status button and verifies that the radio options have loaded.
     */
    public async clickUpdateStatusButton(){
        await this.updateStatusButton.click();
        await this.requestNeedCorrectionDescription.waitForVisible();
    }

    /*** 
     * Clicks on the Save button and checks that the confirmation popup loads.
     */
    public async clickSaveButton(){
        await this.saveButton.click();
        await this.confirmOkButton.waitForVisible();
    }

    /***
     * Return true or false if the card contains the passed request title
     * @param title The name of the card to verify
     * @returns a boolean indicating if the card was found.
     */
    public async checkForCardTitle(title:string): Promise<boolean>{
        CSReporter.info(`Looking for Review Summary Card with title: ${title}`);
        let checkvar = false;
        for(const card of await this.page.locator(this.requestAccordianRoot).all()){
            const cardTitle = await card.locator(this.requestDetailTitle).innerText();
            CSReporter.debug(`Check that ${cardTitle} matches with ${title}...`)
            if(cardTitle === title){
                CSReporter.pass(`Located Review Summary Card with title: ${title}`);
                checkvar = true;
                break;
            }
        }
        return checkvar;
    }

      /***
     * Gets the Company Name 
     */
    public async getCompanyName(): Promise<string>{
        const companyNameText = await this.companyName.first().innerText();
        console.log("Company Name text content: " + companyNameText);
        CSReporter.debug(`Company name on Review Summary Card: ${companyNameText}`);
        return companyNameText ? companyNameText.trim() : "";
    }

    public async clickBackToRequestsModule() {
        CSReporter.info('Clicking on Back button to navigate back to the Requests Module');
        await this.backButton.click();
         await this.waitForPageLoad(); 
        CSReporter.pass('Clicked on Back button to navigate back to the Requests Module');
    }

}