import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tcw-inquiry')
export class TCWInquiryPage extends CSBasePage {
<<<<<<< HEAD
    //private newpage: any;

=======
>>>>>>> efb9345be4d20c9359e87dbeb2d4f7da7b9148c1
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
        xpath: "//h1[text()='Get help from your Relationship Team']",
        description: "Get help from your Relationship Team page is displayed",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private relationShipManage!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Inquiry Page elements initialized');
    }
    // public async clickSubmitLink(): Promise<void> {
    //      await this.inquiryLink.click();
    // }
        
    public async submitInquiryPagesDisplayed(): Promise<boolean> {
        return await this.submitInquiryPage.isVisible();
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

    
}


;