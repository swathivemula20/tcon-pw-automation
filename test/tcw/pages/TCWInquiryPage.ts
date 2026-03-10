import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tcw-inquiry')
export class TCWInquiryPage extends CSBasePage {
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
        return await this.purpleSubmitInquiryButton.isVisible();
    }
//1
    public async tcaTitleIsVisibleOnThePage(): Promise<boolean> {
        return await this.tcaTitle.isVisible();
    }
    //2
    
    //3

    public async purpleSubmitInquiryButtonIsVisible(): Promise<boolean> {
        return await this.purpleSubmitInquiryButton.isVisible();
    }

//4
public async copyrighttext2026ComputershareisDisplayed(): Promise<boolean> {
        return await this.copyrighttext2026Computershare.isVisible();
    }
    //5
    public async privacyPolicyLinkIsDisplayedInTheFooter(): Promise<boolean> {
        return await this.privacyPolicyLink.isVisible();
    }
    //6
    public async termsAndConditionsLinkIsDisplayedInTheFooter(): Promise<boolean> {
        return await this.termsAndConditionsLink.isVisible();
    }

 public async relationShipManagerPageDisplayed(): Promise<boolean> {
        return await this.relationShipManage.isVisible();
    }

    private normalizeTableHeaderText(headerText: string): string {
        return headerText.replace(/\s+/g, ' ').trim();
    }

    public async clientInquiriesTableIsPresent(): Promise<boolean> {
        try {
            return await this.clientInquiriesTable.isVisible();
        } catch {
            return await this.page.locator('table').first().isVisible();
        }
    }

    public async getClientInquiriesTableHeaders(): Promise<string[]> {
        const ctsHeaderTexts: string[] = await this.page.locator('.ctsjv-table__header').allTextContents();
        const headerTexts: string[] = ctsHeaderTexts.length > 0
            ? ctsHeaderTexts
            : await this.page.locator('table thead th').allTextContents();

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
        try {
            return await this.paginationSection.isVisible();
        } catch {
            return await this.page.locator(".pagination, nav[aria-label*='pagination' i]").first().isVisible();
        }
    }

    public async paginationPreviousButtonIsVisible(): Promise<boolean> {
        try {
            return await this.paginationPreviousButton.isVisible();
        } catch {
            return await this.page.locator('button:has-text("Previous")').first().isVisible();
        }
    }

    public async paginationNextButtonIsVisible(): Promise<boolean> {
        try {
            return await this.paginationNextButton.isVisible();
        } catch {
            return await this.page.locator('button:has-text("Next")').first().isVisible();
        }
    }

    
}


;