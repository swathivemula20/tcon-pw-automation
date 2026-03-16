import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCATasks } from './TCATasks';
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
    public readonly requestSummaryTitleBy!: CSWebElement;


    @CSGetElement({
        css: ".tc-accordion-section:first-of-type .tc-accordion",
        description: 'Request Information Accordion',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestInformationAccordianBy!: CSWebElement;

    @CSGetElement({
        css: ".tc-accordion-section:first-of-type .rev-row:first-of-type .rev-label",
        description: 'TCA Request ID Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly tcaRequestIDLabelBy!: CSWebElement;

    @CSGetElement({
        css: ".tc-accordion-section:first-of-type .rev-row:first-of-type .rev-value",
        description: 'TCA Request ID Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly tcaRequestIDValueBy!: CSWebElement;

    @CSGetElement({
        css: ".tc-accordion-section:first-of-type .rev-row:nth-of-type(2) .rev-label",
        description: 'BPM Instance ID Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly bpmInstanceIDLabelBy!: CSWebElement;

    @CSGetElement({
        css: ".tc-accordion-section:first-of-type .rev-row:nth-of-type(2) .rev-value",
        description: 'BPM Instance ID Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly bpmInstanceIDValueBy!: CSWebElement;

    @CSGetElement({
        css: ".tc-accordion-section:first-of-type .rev-row:last-of-type .rev-label",
        description: 'Business Key Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly businessKeyLabelBy!: CSWebElement;

    @CSGetElement({
        css: ".tc-accordion-section:first-of-type .rev-row:last-of-type .rev-value",
        description: 'Business Key Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly businessKeyValueBy!: CSWebElement;

    @CSGetElement({
        css: "button[data-testid='submit-request-button']",
        description: 'Submit Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly submitButtonBy!: CSWebElement;

    public readonly requestAccordianRoot: string = ".tc-accordion-section .tc-accordion-content";
	private readonly requestDetailTitleBy: string = ".fw-bold, div:first-of-type";

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Requests\'s Review Page elements initialized');
    }

    public async waitForPageReady(){
        await this.requestSummaryTitleBy.waitForVisible();
    }

    public async getReviewSummaryCard(title:string): Promise<ReviewSummaryCard>{
        const cards = await this.page.locator(this.requestAccordianRoot).all();
        for(const card of cards){
            const cardTitle = await card.locator(this.requestDetailTitleBy).innerText();
            if(cardTitle.trim() === title){
                CSReporter.info(`Located Review Summary Card with title: ${title}`);
                const reviewSummaryCard = new ReviewSummaryCard(card);
                await reviewSummaryCard.waitForPageReady();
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
        await this.submitButtonBy.highlight();
        await this.submitButtonBy.click();
        // Wait for potential navigation or page update after clicking Submit
        CSReporter.info('Request submitted');
    }
}