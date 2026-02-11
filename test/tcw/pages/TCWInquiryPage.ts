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
        xpath: "(//h2)[1]",
        description: "Title on Submit Inquiry page",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private submitInquiryPage!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Inquiry Page elements initialized');
    }

    public async clickSubmitLink(): Promise<void> {
        await this.inquiryLink.click();
    }

     public async submitInquiryPagesDisplayed(): Promise<boolean> {
        return await this.submitInquiryPage.isVisible();
    }
}