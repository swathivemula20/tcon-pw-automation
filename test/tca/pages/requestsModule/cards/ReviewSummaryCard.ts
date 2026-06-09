import { CSBasePage, CSPage } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-review-summary-card')
export class ReviewSummaryCard extends CSBasePage {
	private readonly requestDetailTitleBy: string = ".request-card .rev-card-heading";

	private readonly requestStatusLabelBy: string = ".home-card div[data-testid*='-status-section'] .me-2";
	private readonly requestStatusBy: string = ".home-card .ctsjv-status-badge";
    private readonly viewDetailsButtonBy: string = "div[data-testid='view-details-button'], button:has-text('View Details'), a:has-text('View Details'), .pointer:has-text('View Details')";
    private readonly detailsModalBy: string = "#ctsjv-modal-portal .ctsjv-message-box";
    private readonly detailsModalCloseButtonBy: string = "#ctsjv-modal-portal .ctsjv-message-box .ctsjv-panel__header button, #ctsjv-modal-portal .ctsjv-message-box button[aria-label='Close']";

    private readonly cardLabelsAndValuesBy: string = "div[class*='-card'] .rev-label, div[class*='-card'] .rev-value, div[class*='-card'] .ctsjv-table__cell";
    private readonly cardHeadersBy: string = "div[class*='-card'] .ctsjv-table__header";

	private readonly sectionRoot: any;

    protected initializeElements(): void {
        CSReporter.debug('Review Summary Card elements initialized');
    }

    /**
     * Optional constructor allows injecting a base `playwright locator` root at runtime. If not provided, the utility will default to using the entire page as the root for element lookups.
     * @param sectionRoot An optional `locator` to scope element lookups
     */
    constructor(sectionRoot: any) {
        super();
        this.sectionRoot = sectionRoot;
    }

    public async waitForPageReady() {
        await this.sectionRoot.locator(this.cardLabelsAndValuesBy).first().waitFor({ state: 'visible', timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000 });
    }

    /***
     * Clicks the View Details button on the card to open a popup with more details about the summary information.
     */
    public async clickViewDetails(): Promise<void> { // TODO return a popup object for the summary details card and update to allow to find specific view details links
        const viewDetailsButton = this.sectionRoot.locator(this.viewDetailsButtonBy).first();
        await viewDetailsButton.waitFor({ state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 });
        await viewDetailsButton.click();
        CSReporter.info('Clicked View Details button on Review Summary Card');
    }

    public async closeViewDetailsModal(): Promise<void> {
        const detailsModal = this.page.locator(this.detailsModalBy).first();
        await detailsModal.waitFor({ state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 });

        const closeButton = this.page.locator(this.detailsModalCloseButtonBy).first();
        await closeButton.waitFor({ state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 });
        await closeButton.click();
        await detailsModal.waitFor({ state: 'hidden', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 });
        CSReporter.info('Closed the Review Summary details modal.');
    }

    /***
     * Returns an array containing all the labels and values found in the summary information on the card (e.g. "Company Name: QA Testing")
     */
    public async getSummaryCardInfo(): Promise<string[]> { // TODO: eventually replace this with some thing a bit more specific for each card type
        const texts: string[] = [];
        if (await this.sectionRoot.locator(this.requestDetailTitleBy).first().isVisible()) {
            for (const element of await this.sectionRoot.locator(this.requestDetailTitleBy).all()) {
                const text = await element.innerText();
                texts.push(text);
            }
        }

        for (const element of await this.sectionRoot.locator(this.cardHeadersBy).all()) {
            const text = await element.innerText();
            texts.push(text);
        }

        for (const element of await this.sectionRoot.locator(this.cardLabelsAndValuesBy).all()) {
            const text = await element.innerText();
            texts.push(text);
        }

        CSReporter.debug(`Pulled the labels and Text on Review Summary Card: ${texts}`);
        return texts;
    }

    /***
     * Gets the Request Status 
     */
    public async getRequestStatus(): Promise<string> {
        const status = await this.sectionRoot.locator(this.requestStatusBy).innerText();
        CSReporter.debug(`Request status on Review Summary Card: ${status}`);
        return status;
    }
}