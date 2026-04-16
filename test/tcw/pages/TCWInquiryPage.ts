import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { expect, type Locator } from '@playwright/test';
import { CTSTableUtility } from '../../tca/pages/utilities/CTSTableUtility';
import { UIHighlightHelper } from '../utils/highlightHelper';
import { faker } from '@faker-js/faker';

@CSPage('tcw-inquiry')
export class TCWInquiryPage extends CSBasePage {
    private readonly clientInquiriesTableSelector: string = '.ctsjv-table';
    private readonly clientInquiriesHeaderSelector: string = '.ctsjv-table__header';
    private readonly clientInquiriesRowSelector: string = '.ctsjv-table__row';

    @CSGetElement({
        css: ".inquiry-link",
        description: "Inquiry Link",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private inquiryLink!: CSWebElement;
    
    @CSGetElement({
        xpath: ".main-content h2",
        description: "Title on Submit Inquiry page",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private submitInquiryPage!: CSWebElement;
    
    @CSGetElement({
        xpath: "//span[text()='TrustConnect™']",
        description: "Trust Connect title is visible on the page",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private tcaTitle!: CSWebElement;
    
    @CSGetElement({
        xpath: "//button[text()='Submit an Inquiry']",
        description: "Purple Submit Inquiry button is visible",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private purpleSubmitInquiryButton!: CSWebElement;

    @CSGetElement({
        css: ".modal-container .modal-title",
        description: "Submit an inquiry to your Relationship Team popup title",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            "css:.modal-overlay.active .modal-title",
            "xpath://h2[contains(@class,'modal-title') and normalize-space(.)='Submit an inquiry to your Relationship Team']"
        ]
    })
    private submitInquiryRelationshipTeamPopupTitle!: CSWebElement;
    
    @CSGetElement({
        xpath: "//div[text()=' Computershare Limited. All rights reserved.']",
        description: "Copyright text -©2026 Computershare Limited-All rights reserved. is displayed at the bottom",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private copyrighttext2026Computershare!: CSWebElement;
    
    @CSGetElement({
        xpath: "//a[contains(@href,'privacy')]",
        description: "Privacy Policy link is displayed in the footer",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private privacyPolicyLink!: CSWebElement;
    
    @CSGetElement({
        xpath: "//a[contains(@href,'terms')]",
        description: "Terms and Conditions link is displayed in the footer",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private termsAndConditionsLink!: CSWebElement;

     @CSGetElement({
        css: ".main-heading",
        description: "Get help from your Relationship Team page is displayed",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private relationShipManage!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-table",
        description: "Client Inquiries table",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            "css:table",
            "css:[role='table']",
            "css:[role='grid']"
        ]
    })
    private clientInquiriesTable!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-paginator",
        description: "Client Inquiries pagination section",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            "css:.pagination",
            "css:nav[aria-label*='pagination' i]"
        ]
    })
    private paginationSection!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-paginator__nav-prev-button",
        description: "Pagination Previous button",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
        ]
    })
    private paginationPreviousButton!: CSWebElement;

     @CSGetElement({
        css: ".form-select",
        description: "Inquiry Topic dropdown",
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
        ]
    })
    private inquiryTopicDropdown!: CSWebElement;

    
     @CSGetElement({
        css: ".deal-search-input",
        description: "Deal dropdown",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 30000,
        selfHeal: true,
        alternativeLocators: [
        ]
    })
    private dealDropdown!: CSWebElement;

    @CSGetElement({
        css: ".submit-modal-button",
        description: "Submit Inquiry button",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 30000,
        selfHeal: true,
        alternativeLocators: [
        ]
    })
    public submitButton!: CSWebElement;

      @CSGetElement({
        css: ".form-textarea",
        description: "Inquiry Details text area",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
        ]
    })
    private inquiryDetailsTextArea!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-paginator__nav-next-button",
        description: "Pagination Next button",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            "css:button:has-text(\"Next\")"
        ]
    })
    private paginationNextButton!: CSWebElement;

    
    @CSGetElement({
        css: ".success-banner-content",
        description: "Success banner content",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true,
    })
    private successBannerContent!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Inquiry Page elements initialized');
    }

        
    public async submitInquiryPagesDisplayed(): Promise<boolean> {
        return await this.purpleSubmitInquiryButton.isVisibleWithTimeout(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

    public async tcaTitleIsVisibleOnThePage(): Promise<boolean> {
        const isVisible = await this.tcaTitle.isVisibleWithTimeout(this.config.getNumber('EXPECT_TIMEOUT', 10000));
        if (isVisible) {
            await UIHighlightHelper.highlight(this.tcaTitle, this.page);
        }
        return isVisible;
    }
   
    public async purpleSubmitInquiryButtonIsVisible(): Promise<boolean> {
        const isVisible = await this.purpleSubmitInquiryButton.isVisibleWithTimeout(this.config.getNumber('EXPECT_TIMEOUT', 10000));
        if (isVisible) {
            await UIHighlightHelper.highlight(this.purpleSubmitInquiryButton, this.page);
        }
        return isVisible;
    }

    public async clickSubmitAnInquiryButton(): Promise<void> {
        await UIHighlightHelper.highlight(this.purpleSubmitInquiryButton, this.page);
        await this.purpleSubmitInquiryButton.click();
        CSReporter.info('Submit an Inquiry button clicked');
    }

    public async submitInquiryRelationshipTeamPopupIsOpen(): Promise<boolean> {
        const isVisible = await this.submitInquiryRelationshipTeamPopupTitle.isVisibleWithTimeout(this.config.getNumber('EXPECT_TIMEOUT', 10000));
        if (isVisible) {
            await UIHighlightHelper.highlight(this.submitInquiryRelationshipTeamPopupTitle, this.page);
        }
        return isVisible;
    }
    public async copyrighttext2026ComputershareisDisplayed(): Promise<boolean> {
    const isVisible = await this.copyrighttext2026Computershare.isVisibleWithTimeout(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    if (isVisible) {
        await UIHighlightHelper.highlight(this.copyrighttext2026Computershare, this.page);
    }
    return isVisible;
    }
   
    public async privacyPolicyLinkIsDisplayedInTheFooter(): Promise<boolean> {
        const isVisible = await this.privacyPolicyLink.isVisibleWithTimeout(this.config.getNumber('EXPECT_TIMEOUT', 10000));
        if (isVisible) {
            await UIHighlightHelper.highlight(this.privacyPolicyLink, this.page);
        }
        return isVisible;
    }
   
    public async termsAndConditionsLinkIsDisplayedInTheFooter(): Promise<boolean> {
        const isVisible = await this.termsAndConditionsLink.isVisibleWithTimeout(this.config.getNumber('EXPECT_TIMEOUT', 10000));
        if (isVisible) {
            await UIHighlightHelper.highlight(this.termsAndConditionsLink, this.page);
        }
        return isVisible;
    }

 public async relationShipManagerPageDisplayed(): Promise<boolean> {
     return await this.relationShipManage.isVisibleWithTimeout(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

    private normalizeTableHeaderText(headerText: string): string {
        return headerText.replace(/\s+/g, ' ').trim();
    }

    private async resolveClientInquiriesTableLocator(): Promise<Locator> {
        const timeout = this.config.getNumber('EXPECT_TIMEOUT', 10000);
        const tables = this.page.locator(this.clientInquiriesTableSelector);

        try {
            await tables.first().waitFor({ state: 'attached', timeout });
        } catch {
            // ignore
        }

        const count = await tables.count();
        if (count === 0) {
            return this.page.locator('table').first();
        }

        // Prefer a visible table with the most rows (usually the real table, not a header clone)
        let bestIndex = 0;
        let bestScore = Number.NEGATIVE_INFINITY;
        for (let index = 0; index < count; index++) {
            const table = tables.nth(index);
            const isVisible = await table.isVisible().catch(() => false);
            const rowCount = await table.locator(this.clientInquiriesRowSelector).count().catch(() => 0);
            const score = (isVisible ? 1000 : 0) + rowCount;
            if (score > bestScore) {
                bestScore = score;
                bestIndex = index;
            }
        }

        return tables.nth(bestIndex);
    }

    public async clientInquiriesTableIsPresent(): Promise<boolean> {
        try {
            await new CTSTableUtility().waitForPageReady();
            return true;
        } catch {
            return false;
        }
    }

    public async getClientInquiriesTableHeaders(): Promise<string[]> {
        const table = await this.resolveClientInquiriesTableLocator();
        const ctsHeaderTexts: string[] = await table.locator(this.clientInquiriesHeaderSelector).allTextContents();
        const headerTexts: string[] = ctsHeaderTexts.length > 0
            ? ctsHeaderTexts
            : await table.locator('thead th').allTextContents();

        return headerTexts
            .map((headerText: string) => this.normalizeTableHeaderText(headerText))
            .filter((headerText: string) => headerText.length > 0);
    }

    public async paginationSectionIsVisible(): Promise<boolean> {
        return await this.paginationSection.isVisibleWithTimeout(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

    public async paginationPreviousButtonIsVisible(): Promise<boolean> {
        return await this.paginationPreviousButton.isVisibleWithTimeout(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

    public async paginationNextButtonIsVisible(): Promise<boolean> {
        return await this.paginationNextButton.isVisibleWithTimeout(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

    /**
     * Selects an option from the Inquiry Topic dropdown.
     * @param option Visible option value to select.
     */
    public async selectInquiryTopic(option: string): Promise<void> {
        await UIHighlightHelper.highlight(this.page.locator(".form-select").first(), this.page);
        await this.page.locator(".form-select").first().selectOption(option);
        CSReporter.info(`Selected "${option}" from the Inquiry Topic dropdown`);
    }

    /**
     * Selects a deal from the deal dropdown suggestions.
     * @param option Visible deal label to select.
     */
    public async selectDeal(option: string): Promise<void> {
        await UIHighlightHelper.highlight(this.dealDropdown.first(), this.page);
        await this.dealDropdown.first().click();
        await this.page.getByText(`${option}`).last().click();
        CSReporter.info(`Selected "${option}" from the Deal dropdown`);
    }

    /**
     * Enters randomly generated inquiry details in the details text area.
     */
    public async enterInquiryDetails(): Promise<void> {
        await UIHighlightHelper.highlight(this.inquiryDetailsTextArea, this.page);
        const text = faker.lorem.sentence();
        await this.inquiryDetailsTextArea.fill(text);
        CSReporter.info(`Entered "${text}" in the Inquiry Details text area`);
    }

    /**
     * Verifies whether the success banner contains the expected message.
     * @param message Expected confirmation text.
     */
    public async confirmationMessageIsDisplayed(message: string): Promise<boolean> {
        await UIHighlightHelper.highlight(this.successBannerContent, this.page);
        const text = await this.successBannerContent.textContent();
        return text?.includes(message) ?? false;
    }


     /**
     * Clicks on the request Id of the first inquiry in the Client Inquiries table and validates that the inquiry details popup is displayed with correct details of the submitted inquiry
     */
  public async clickAndValidateOnRequestId(): Promise<void> {
        await UIHighlightHelper.highlight(this.page.locator("tr > td > a").last(), this.page);
        await this.page.locator("tr > td > a").last().click();
        CSReporter.info(`Clicked on the request Id to validate the details of the submitted inquiry`);
        const inquiryDetailsText = await this.page.locator(".inquiry-modal-status > span").textContent();
        expect(inquiryDetailsText).toContain("Submitted");
        CSReporter.pass("Validated the details of the submitted inquiry");
    }

    
}


