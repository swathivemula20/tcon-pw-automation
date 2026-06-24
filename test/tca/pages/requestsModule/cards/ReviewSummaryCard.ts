import { CSBasePage, CSPage } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-review-summary-card')
export class ReviewSummaryCard extends CSBasePage {
	private readonly requestDetailTitleBy: string = ".request-card .rev-card-heading";
    private readonly sectionContentBy: string = ":scope";

	private readonly requestStatusLabelBy: string = ".home-card div[data-testid*='-status-section'] .me-2";
	private readonly requestStatusBy: string = ".home-card .ctsjv-status-badge";
    private readonly viewDetailsButtonBy: string = "div[data-testid='view-details-button'], button:has-text('View Details'), a:has-text('View Details'), .pointer:has-text('View Details')";
    private readonly detailsModalBy: string = "#ctsjv-modal-portal .ctsjv-message-box";
    private readonly detailsModalCloseButtonBy: string = "#ctsjv-modal-portal .ctsjv-message-box .ctsjv-panel__header button, #ctsjv-modal-portal .ctsjv-message-box button[aria-label='Close']";
    private readonly emptyStateMessageBy: string = "text=/No user modifications found\.?/i";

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
        await this.sectionRoot.locator(this.sectionContentBy).waitFor({ state: 'visible', timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000 });
    }

    private async waitForViewDetailsButton(detailContext?: string): Promise<any> {
        let remainingWaitMs = Number(process.env.ACTION_TIMEOUT) || 10000;
        let emptyStateObserved = false;

        while (remainingWaitMs > 0) {
            try {
                const viewDetailsButton = await this.getViewDetailsButton(detailContext);
                const isVisible = await viewDetailsButton.isVisible().catch(() => false);

                if (isVisible) {
                    return viewDetailsButton;
                }
            } catch {
                // The review card can briefly render without its view-details action while the summary refreshes.
            }

            if (!emptyStateObserved) {
                const emptyStateVisible = await this.sectionRoot.locator(this.emptyStateMessageBy).first().isVisible().catch(() => false);

                if (emptyStateVisible) {
                    emptyStateObserved = true;
                    CSReporter.info('Modify Users review card is still showing the empty-state message while waiting for View Details.');
                }
            }

            await this.page.waitForTimeout(1000);
            remainingWaitMs -= 1000;
        }

        throw new Error(detailContext
            ? `View Details button with context "${detailContext}" did not become visible in Review Summary Card.`
            : 'View Details button did not become visible in Review Summary Card.');
    }

    private async getViewDetailsButton(detailContext?: string): Promise<any> {
        CSReporter.info('Looking for the View Details buttons.');
        await this.sectionRoot.locator(this.viewDetailsButtonBy).first().waitFor({ state: 'visible', timeout: Number(process.env.EXPECT_TIMEOUT) || 10000 });
        const viewDetailsButtons = this.sectionRoot.locator(this.viewDetailsButtonBy);
        

        if (!detailContext) {
            CSReporter.info('Found the first View Details button!');
            return viewDetailsButtons.first();
        }

        const normalizedDetailContext = detailContext.trim().toLowerCase();
        const buttonCount = await viewDetailsButtons.count();
        CSReporter.info(`Found ${buttonCount} view details buttons.`);

        if (normalizedDetailContext.includes('account activity') && buttonCount > 0) {
            CSReporter.info('Found the Account Activity View Details button.');
            return viewDetailsButtons.nth(0);
        }

        if (normalizedDetailContext.includes('account statements') && buttonCount > 1) {
            CSReporter.info('Found the Account Statements View Details button.');
            return viewDetailsButtons.nth(1);
        }

        for (let index = 0; index < buttonCount; index++) {
            CSReporter.info(`Looking at the ${index} View Button`);
            const button = viewDetailsButtons.nth(index);
            const candidateTexts = await Promise.all([
                button.innerText().catch(() => ''),
                button.locator("xpath=ancestor::*[contains(@class,'ctsjv-table__row')][1]").innerText().catch(() => ''),
                button.locator("xpath=ancestor::*[contains(@class,'ctsjv-row')][1]").innerText().catch(() => ''),
                button.locator('xpath=ancestor::li[1]').innerText().catch(() => ''),
                button.locator('xpath=ancestor::tr[1]').innerText().catch(() => '')
            ]);

            if (candidateTexts.some(text => text.toLowerCase().includes(normalizedDetailContext))) {
                CSReporter.info('Finally found the View Details button.');
                return button;
            }
        }

        throw new Error(`View Details button with context "${detailContext}" not found in Review Summary Card.`);
    }

    /***
     * Clicks a View Details button on the card to open a popup with more details about the summary information.
     * @param detailContext Optional text used to identify the specific View Details link to open within the card.
     */
    public async clickViewDetails(detailContext?: string): Promise<void> { // TODO return a popup object for the summary details card and update to allow to find specific view details links
        const viewDetailsButton = await this.waitForViewDetailsButton(detailContext);// TODO Need to simplify this method
        await viewDetailsButton.click();

        const detailsModal = this.page.locator(this.detailsModalBy).first();
        await detailsModal.waitFor({ state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 });
        if (detailContext) {
            CSReporter.info(`Clicked View Details button on Review Summary Card for context: ${detailContext}`);
            return;
        }

        CSReporter.info('Clicked View Details button on Review Summary Card');
    }

    public async closeViewDetailsModal(): Promise<void> {
        const closeButton = this.page.locator(this.detailsModalCloseButtonBy).first();
        await closeButton.waitFor({ state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 });
        await closeButton.click();

        const detailsModal = this.page.locator(this.detailsModalBy).first();
        await detailsModal.waitFor({ state: 'hidden', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 });
        CSReporter.info('Closed the Review Summary details modal.');
    }

    public async getOpenViewDetailsText(): Promise<string> {
        const detailsModal = this.page.locator(this.detailsModalBy).first();
        await detailsModal.waitFor({ state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 });
        return await detailsModal.innerText();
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