import { CSBasePage, CSPage } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-review-summary-card')
export class ReviewSummaryCard extends CSBasePage {
	private readonly requestDetailTitleBy: string = ".tc-accordion span";
	private readonly requestDetailSubTitleBy: string = ".request-card .rev-card-heading";

	private readonly requestStatusLabelBy: string = ".home-card div[data-testid*='-status-section'] .me-2";
	private readonly requestStatusBy: string = ".home-card .ctsjv-status-badge";
	private readonly viewDetailsButtonBy: string = "div[data-testid='view-details-button']";

    private readonly cardLabelsAndValuesBy: string = "div[class*='-card'] .rev-label, div[class*='-card'] .rev-value"

	private sectionRoot: any;
    
    protected initializeElements(): void {
        CSReporter.debug('Review Summary Card elements initialized');
    } /**
     * Optional constructor allows injecting a base `playwright locator` root at runtime. If not provided, the utility will default to using the entire page as the root for element lookups.
     * @param sectionRoot An optional `locator` to scope element lookups
     */
    constructor(sectionRoot: any) {
        super();
            this.sectionRoot = sectionRoot;
    }

    public async waitForPageReady(){
        await this.page.locator(this.requestDetailTitleBy).waitFor({ state: 'visible', timeout: Number(process.env.EXPECT_TIMEOUT) || 10000 });
    }

    /***
     * Clicks the View Details button on the card to open a popup with more details about the summary information.
     */
    public async clickViewDetails(){ // TODO return a popup object for the summary details card
        const viewDetailsButton = this.sectionRoot.locator(this.viewDetailsButtonBy);
        await viewDetailsButton.waitFor({ state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 });
        await viewDetailsButton.highlight();
        await viewDetailsButton.click();
        CSReporter.info('Clicked View Details button on Review Summary Card');
    }

    /***
     * Returns the text of the first line of summary information on the card (e.g. "Trust Accounts: Active")
     */
    public async getSummaryCardInfo(): Promise<string[]>{
        const texts: string[] = [];
        const elements = await this.sectionRoot.locator(this.cardLabelsAndValuesBy).all();
        for(const element of elements){
            const text = await element.innerText();
            texts.push(text);
        }
        CSReporter.debug(`Pulled the labels and Text on Review Summary Card: ${texts}`);
        return texts;
    }

    /***
     * Gets the Request Status 
     */
    public async getRequestStatus(): Promise<string>{
        const status = await this.sectionRoot.locator(this.requestStatusBy).innerText();
        CSReporter.debug(`Request status on Review Summary Card: ${status}`);
        return status;
    }
}