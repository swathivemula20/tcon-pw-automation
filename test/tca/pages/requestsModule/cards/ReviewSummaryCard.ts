import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-review-summary-card')
export class ReviewSummaryCard extends CSBasePage {
	private readonly requestDetailTitleBy: string = ".fw-bold, div:first-of-type";

	private readonly requestStatusLabelBy: string = "div[data-testid='memberUpdates'] .me-2";
	private readonly requestStatusBy: string = "div[data-testid='memberUpdates'] .ctsjv-status-badge, .home-card > div:nth-of-type(2) .ctsjv-status-badge";
	private readonly viewDetailsButtonBy: string = "div[data-testid='memberUpdates'] button";

	private readonly firstSetSummaryTextBy: string = ".align-items-start .text-start:first-of-type .mb-2";
	private readonly firstSetAddedTextBy: string = ".align-items-start .text-start:first-of-type .text-muted";
	private readonly secondSetSummaryTextBy: string = ".align-items-start .text-start:nth-of-type(2) .mb-2";
	private readonly secondSetAddedTextBy: string = ".align-items-start .text-start:nth-of-type(2) .text-muted";
	private readonly thirdSetSummaryTextBy: string = ".align-items-start .text-start:last-of-type .mb-2";
	private readonly thirdSetAddedTextBy: string = ".align-items-start .text-start:last-of-type .text-muted";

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
    public async getFirstLineSummaryInfo(): Promise<string[]>{
        const statusLabel = await this.sectionRoot.locator(this.firstSetSummaryTextBy).innerText();
        const status = await this.sectionRoot.locator(this.firstSetAddedTextBy).innerText();
        CSReporter.debug(`First line of the summary info on Review Summary Card: ${statusLabel} ${status}`);
        return [statusLabel, status];
    }

    /***
     * Returns the text of the second line of summary information on the card (e.g. "Trust Accounts: Active")
     */
    public async getSecondLineSummaryInfo(): Promise<string[]>{
        const statusLabel = await this.sectionRoot.locator(this.secondSetSummaryTextBy).innerText();
        const status = await this.sectionRoot.locator(this.secondSetAddedTextBy).innerText();
        CSReporter.debug(`Second line of the summary info on Review Summary Card: ${statusLabel} ${status}`);
        return [statusLabel, status];
    }

    /***
     * Returns the text of the third line of summary information on the card (e.g. "Trust Accounts: Active")
     */
    public async getThirdLineSummaryInfo(): Promise<string[]>{
        const statusLabel = await this.sectionRoot.locator(this.thirdSetSummaryTextBy).innerText();
        const status = await this.sectionRoot.locator(this.thirdSetAddedTextBy).innerText();
        CSReporter.debug(`Third line of the summary info on Review Summary Card: ${statusLabel} ${status}`);
        return [statusLabel, status];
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