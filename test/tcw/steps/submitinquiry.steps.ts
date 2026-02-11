import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWLandingPage } from "../pages/TCWLandingPage";
import { TCWLoginPage } from "../pages/TCWLoginPage";
import { TCWHomePage } from "../pages/TCWHomePage";
import { TCWInquiryPage } from "../pages/TCWInquiryPage"; // <-- Import the inquiry page
import { expect } from "@computershare.cct/cs-playwright-test-framework/assertions";
import { assert } from "console";

@StepDefinitions
export class SubmitInquirySteps{

    @Page("tcw-inquiry")
    private inquiryPage!: TCWInquiryPage; // <-- Add inquiry page property
    newPage: any;
    
    @CSBDDStepDef("I click on the Link Submit or View Inquiries")
    public async clickOnSubmitOrViewInquiries(): Promise<void> {
        CSReporter.info("Clicking Submit or View Inquiry link");
        
        // Wait for new page to open when clicking the link
        const [newPage] = await Promise.all([
            this.inquiryPage.getPage().context().waitForEvent('page'),
            this.inquiryPage.clickSubmitLink()
        ]);

         if (!this.newPage) {
            throw new Error('New page not found. Make sure you clicked the Submit Inquiry link first.');
        }
        
        
        // Store the new page reference
        this.newPage = newPage;
        
        // Wait for the new page to load
        await newPage.waitForLoadState('domcontentloaded');
        await newPage.waitForLoadState('networkidle');
        
        CSReporter.pass("Clicked on Submit or View Inquiry link and new tab opened");
    }

    @CSBDDStepDef("Submitted Inquires page is displayed with new tab")
    public async submittedInquiresPageIsDisplayedWithNewTab(): Promise<void> {
        // Switch context to the new page
        if (!this.newPage) {
            throw new Error('New page not found. Make sure you clicked the Submit Inquiry link first.');
        }
        
    // Verify the page is displayed
  const isDisplayed = await this.inquiryPage.submitInquiryPagesDisplayed();
        assert(isDisplayed, "Submitted Inquires page is not displayed in the new tab");
        CSReporter.pass("Submitted Inquires page is displayed with new tab");
    }    
}