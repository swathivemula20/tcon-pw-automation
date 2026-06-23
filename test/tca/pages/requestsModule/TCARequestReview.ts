import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { ReviewSummaryCard } from './cards/ReviewSummaryCard';

@CSPage('tca-request-review')
export class TCARequestReview extends CSBasePage {

    @CSGetElement({ 
        css: '.review-request-heading[data-testid="review-request"]',
        description: 'Request Summary Title',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestSummaryTitle!: CSWebElement;


    @CSGetElement({
        css: ".tc-accordion-section:nth-of-type(2) .tc-accordion",
        description: 'Request Information Accordion',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestInformationAccordian!: CSWebElement;

    @CSGetElement({
        css: ".tc-accordion-section:nth-of-type(2) .rev-row:first-of-type .rev-label",
        description: 'TCA Request ID Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly tcaRequestIDLabel!: CSWebElement;

    @CSGetElement({
        css: ".tc-accordion-section:nth-of-type(2) .rev-row:first-of-type .rev-value",
        description: 'TCA Request ID Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly tcaRequestIDValue!: CSWebElement;

    @CSGetElement({
        css: ".tc-accordion-section:nth-of-type(2) .rev-row:nth-of-type(2) .rev-label",
        description: 'BPM Instance ID Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly bpmInstanceIDLabel!: CSWebElement;

    @CSGetElement({
        css: ".tc-accordion-section:nth-of-type(2) .rev-row:nth-of-type(2) .rev-value",
        description: 'BPM Instance ID Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly bpmInstanceIDValue!: CSWebElement;

    
      @CSGetElement({ 
        xpath: '//div[text()="Company Name"]/following-sibling::div',
        description: 'Request Information Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly companyName!: CSWebElement;

    @CSGetElement({
        css: ".tc-accordion-section:nth-of-type(2) .rev-row:last-of-type .rev-label",
        description: 'Business Key Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly businessKeyLabel!: CSWebElement;

    @CSGetElement({
        css: ".tc-accordion-section:first-of-type .rev-row:last-of-type .rev-value",
        description: 'Business Key Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly businessKeyValue!: CSWebElement;

    @CSGetElement({
        css: "button[data-testid='submit-request-button']",
        description: 'Submit Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly submitButton!: CSWebElement;

    @CSGetElement({
        xpath: "//span[contains(text(),'OK')]/parent::button",
        description: 'Confirmation OK Button',
        waitForVisible: true,   
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly okButton!: CSWebElement;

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

    private readonly requestAccordianRoot: string = ".tc-accordion-section";
    private readonly requestDetailTitle: string = ".tc-accordion span";
    //private readonly requestDetailTitle: string = ".tc-accordion span, .tc-accordion-content rev-card-heading";

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Requests\'s Review Page elements initialized');
    }

    public async waitForPageReady(){
        await this.requestSummaryTitle.waitForVisible();
    }

    public async reloadReviewPage(): Promise<void> {
        CSReporter.info('Reloading the Review page to refresh summary card data.');
        await this.page.reload();

        if (await this.requestSummaryTitle.isVisible().catch(() => false)) {
            await this.waitForPageLoad();
            await this.waitForPageReady();
            return;
        }

        if (await this.newRequestHeader.isVisible().catch(() => false)) {
            CSReporter.info('Review page reload returned to Request Information. Navigating forward to Review again.');

            for (let step = 0; step < 2; step++) {
                await this.nextButton.waitForVisible();
                await this.nextButton.click();

                let remainingWaitMs = Number(process.env.NAVIGATION_TIMEOUT) || 10000;
                while (remainingWaitMs > 0) {
                    if (await this.requestSummaryTitle.isVisible().catch(() => false)) {
                        await this.waitForPageLoad();
                        await this.waitForPageReady();
                        return;
                    }

                    await this.page.waitForTimeout(500);
                    remainingWaitMs -= 500;
                }
            }
        }

        await this.waitForPageLoad();
        await this.waitForPageReady();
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
                await reviewSummaryCard.waitForPageReady();
                CSReporter.pass(`Located Review Summary Card with title: ${title}`);
                return reviewSummaryCard;
            }
        }
        throw new Error(`Review Summary Card with title: ${title} not found`);
    }


    /*** 
     * Clicks the Submit button to submit the request and navigates to a confirmation page or dashboard
     * 
     */
    public async clickSubmitButton(){
        await this.submitButton.highlight();
        await this.submitButton.click();
        CSReporter.info('Request submitted');
    }
/*** 
     * get the request ID and BPM instance ID from the Request Information section of the review page. This is used for validation and debugging purposes in the tests, to ensure that the correct request is being reviewed and submitted.
     * 
     */
    public async getRequestId(): Promise<string>{
        await this.tcaRequestIDValue.waitForVisible();
        const requestId = await this.tcaRequestIDValue.innerText();
        CSReporter.info(`Request ID: ${requestId}`);
        return requestId;
    }
    public async getBPMInstanceId(): Promise<string>{
        await this.bpmInstanceIDValue.waitForVisible();
        const bpmInstanceId = await this.bpmInstanceIDValue.innerText();
        CSReporter.info(`BPM Instance ID: ${bpmInstanceId}`);
        return bpmInstanceId;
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
}

