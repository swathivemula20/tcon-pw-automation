import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWLandingPage } from "../pages/TCWLandingPage";
import { TCWLoginPage } from "../pages/TCWLoginPage";
import { TCWHomePage } from "../pages/TCWHomePage";
import { expect } from "@computershare.cct/cs-playwright-test-framework/assertions";
import { assert } from "console";
import { TCWInquiryPage } from "../pages/TCWInquiryPage ";
@StepDefinitions
export class SubmitInquirySteps{
    @Page("tcw-inquiry")
    private readonly inquiryPage!: TCWInquiryPage; // <-- Add inquiry page property
    newPage: any;

    @Page("tcw-home")
    private readonly homePage!: TCWHomePage;
    
    @CSBDDStepDef("I click on the Link Submit or View Inquiries")
    public async clickOnSubmitOrViewInquiries(): Promise<void> {
        CSReporter.info("Clicking Submit or View Inquiry link");
        this.homePage.clickSubmitLink(); // Click the link to open the new page
        
        // Wait for new page to open when clicking the link
        const newPage = await this.homePage.getPage().context().waitForEvent('page');
         if (!this.newPage) {
            throw new Error('New page not found. Make sure you clicked the Submit Inquiry link first.');
        }        
        
        // Store the new page reference
        this.newPage = newPage;
        
        // Wait for the new page to load
        await this.newPage.waitForLoadState('domcontentloaded');
        await this.newPage.waitForLoadState('networkidle');
        
        CSReporter.pass("Clicked on Submit or View Inquiry link and new tab opened");
    }
    @CSBDDStepDef("Submitted Inquires page is displayed with new tab")
    public async submittedInquiresPageIsDisplayedWithNewTab(): Promise<void> {
        // Switch context to the new page
        
    // Verify the page is displayed
  const isDisplayed = await this.inquiryPage.submitInquiryPagesDisplayed();
        assert(isDisplayed, "Submitted Inquires page is not displayed in the new tab");
        CSReporter.pass("Submitted Inquires page is displayed with new tab");
    }    
//line paste 
    @CSBDDStepDef("Trust Connect title is visible on the page")
    public async TrustConnectTitleIsVisibleOnThePage(): Promise<void> {
        // Switch context to the new page
        if (!this.newPage) {
            throw new Error('Trust Connect title is NOT visible on the page');
        }
        
    // Verify the page is displayed
  const isDisplayed = await this.inquiryPage.tcaTitleIsVisibleOnThePage();
        assert(isDisplayed, "Trust Connect title is NOT visible on the page");
        CSReporter.pass("Trust Connect title is visible on the page");
    }    

    //paste 2
    
    //paste 3
    @CSBDDStepDef("Purple Submit Inquiry button is visible")
    public async purpleSubmitInquiryButtonIsVisible(): Promise<void> {
        // Switch context to the new page
        if (!this.newPage) {
            throw new Error('Purple Submit Inquiry button is not visible');
        }
        
    // Verify the page is displayed
  const isDisplayed = await this.inquiryPage.purpleSubmitInquiryButtonIsVisible();
        assert(isDisplayed, "Purple Submit Inquiry button is not visible");
        CSReporter.pass("Purple Submit Inquiry button is visible");
    }    

    //4

    @CSBDDStepDef("Copyright text -©2026 Computershare Limited-All rights reserved. is displayed at the bottom")
    public async copyrighttext2026ComputershareisDisplayed(): Promise<void> {
        // Switch context to the new page
        if (!this.newPage) {
            throw new Error('Copyright text -©2026 Computershare Limited-All rights reserved. is not displayed at the bottom');
        }
        
    // Verify the page is displayed
  const isDisplayed = await this.inquiryPage.copyrighttext2026ComputershareisDisplayed();
        assert(isDisplayed, "Copyright text -©2026 Computershare Limited-All rights reserved. is not displayed at the bottom");
        CSReporter.pass("Copyright text -©2026 Computershare Limited-All rights reserved. is displayed at the bottom");
    }    

    //5
    @CSBDDStepDef("Privacy Policy link is displayed in the footer")
    public async privacyPolicyLinkIsDisplayedInTheFooter(): Promise<void> {
        // Switch context to the new page
        if (!this.newPage) {
            throw new Error('Privacy Policy link is not displayed in the footer');
        }
        
    // Verify the page is displayed
  const isDisplayed = await this.inquiryPage.privacyPolicyLinkIsDisplayedInTheFooter();
        assert(isDisplayed, "Privacy Policy link is not displayed in the footer");
        CSReporter.pass("Privacy Policy link is displayed in the footer");
    }    

    //6

    @CSBDDStepDef("Terms and Conditions link is displayed in the footer")
    public async termsAndConditionsLinkIsDisplayedInTheFooter(): Promise<void> {
        // Switch context to the new page
        if (!this.newPage) {
            throw new Error('Terms and Conditions link is not displayed in the footer');
        }
        
    // Verify the page is displayed
  const isDisplayed = await this.inquiryPage.termsAndConditionsLinkIsDisplayedInTheFooter();
        assert(isDisplayed, "Terms and Conditions link is not displayed in the footer");
        CSReporter.pass("Terms and Conditions link is displayed in the footer");
    }    

@CSBDDStepDef("Get help from your Relationship Team page is displayed")
    public async getethelpfromyourRelationshipTeampageisdisplayed(): Promise<void> {
        // Switch context to the new page
        if (!this.newPage) {
            throw new Error('Get help from your Relationship Team page is NOT displayed');
        }
        
    // Verify the page is displayed
  const isDisplayed = await this.inquiryPage.relationShipManagerPageDisplayed();
        assert(isDisplayed, "Get help from your Relationship Team page is NOT displayed");
        CSReporter.pass("Get help from your Relationship Team page is displayed");
    }    

}
