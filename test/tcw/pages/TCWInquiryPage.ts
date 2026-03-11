import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { clickWithHighlight, isVisibleWithHighlight } from '../utils/uiHelpers';
import type { Locator } from '@playwright/test';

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
    //1
    @CSGetElement({
        xpath: "//span[text()='TrustConnect™']",
        description: "Trust Connect title is visible on the page",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private tcaTitle!: CSWebElement;
    //2
    
    //3
    @CSGetElement({
        xpath: "//button[text()='Submit an Inquiry']",
        description: "Purple Submit Inquiry button is visible",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private purpleSubmitInquiryButton!: CSWebElement;

    @CSGetElement({
        xpath: "//*[contains(normalize-space(),'Submit an inquiry to your Relationship Team')]",
        description: "Submit an inquiry to your Relationship Team popup title",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    private submitInquiryRelationshipTeamPopupTitle!: CSWebElement;
    //4
    @CSGetElement({
        xpath: "//div[text()=' Computershare Limited. All rights reserved.']",
        description: "Copyright text -©2026 Computershare Limited-All rights reserved. is displayed at the bottom",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private copyrighttext2026Computershare!: CSWebElement;
    //5
    @CSGetElement({
        xpath: "//a[contains(@href,'privacy')]",
        description: "Privacy Policy link is displayed in the footer",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private privacyPolicyLink!: CSWebElement;
    //6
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
            "css:button:has-text(\"Previous\")"
        ]
    })
    private paginationPreviousButton!: CSWebElement;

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

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Inquiry Page elements initialized');
    }
    // public async clickSubmitLink(): Promise<void> {
    //      await this.inquiryLink.click();
    // }
        
    public async submitInquiryPagesDisplayed(): Promise<boolean> {
        return await isVisibleWithHighlight(this.purpleSubmitInquiryButton, this.page);
    }
//1
    public async tcaTitleIsVisibleOnThePage(): Promise<boolean> {
        return await isVisibleWithHighlight(this.tcaTitle, this.page);
    }
    //2
    
    //3

    public async purpleSubmitInquiryButtonIsVisible(): Promise<boolean> {
        return await isVisibleWithHighlight(this.purpleSubmitInquiryButton, this.page);
    }

    public async clickSubmitAnInquiryButton(): Promise<void> {
        await clickWithHighlight(this.purpleSubmitInquiryButton, this.page);
        CSReporter.info('Submit an Inquiry button clicked');
    }

    public async submitInquiryRelationshipTeamPopupIsOpen(): Promise<boolean> {
        return await isVisibleWithHighlight(this.submitInquiryRelationshipTeamPopupTitle, this.page);
    }

//4
public async copyrighttext2026ComputershareisDisplayed(): Promise<boolean> {
        return await isVisibleWithHighlight(this.copyrighttext2026Computershare, this.page);
    }
    //5
    public async privacyPolicyLinkIsDisplayedInTheFooter(): Promise<boolean> {
        return await isVisibleWithHighlight(this.privacyPolicyLink, this.page);
    }
    //6
    public async termsAndConditionsLinkIsDisplayedInTheFooter(): Promise<boolean> {
        return await isVisibleWithHighlight(this.termsAndConditionsLink, this.page);
    }

 public async relationShipManagerPageDisplayed(): Promise<boolean> {
     return await isVisibleWithHighlight(this.relationShipManage, this.page);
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
        const table = await this.resolveClientInquiriesTableLocator();
        const isPresent = await isVisibleWithHighlight(table, this.page).catch(() => false);
        if (isPresent) {
            return true;
        }
        return await isVisibleWithHighlight(this.page.locator('table').first(), this.page);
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

    public async getClientInquiriesTableHeaderCount(): Promise<number> {
        return (await this.getClientInquiriesTableHeaders()).length;
    }

    public async clientInquiriesTableHasHeaderRow(): Promise<boolean> {
        return (await this.getClientInquiriesTableHeaderCount()) > 0;
    }

    public async paginationSectionIsVisible(): Promise<boolean> {
        const primary = await isVisibleWithHighlight(this.paginationSection, this.page);
        if (primary) {
            return true;
        }
        return await isVisibleWithHighlight(this.page.locator(".pagination, nav[aria-label*='pagination' i]").first(), this.page);
    }

    public async paginationPreviousButtonIsVisible(): Promise<boolean> {
        const primary = await isVisibleWithHighlight(this.paginationPreviousButton, this.page);
        if (primary) {
            return true;
        }
        return await isVisibleWithHighlight(this.page.locator('button:has-text("Previous")').first(), this.page);
    }

    public async paginationNextButtonIsVisible(): Promise<boolean> {
        const primary = await isVisibleWithHighlight(this.paginationNextButton, this.page);
        if (primary) {
            return true;
        }
        return await isVisibleWithHighlight(this.page.locator('button:has-text("Next")').first(), this.page);
    }

    
}


;