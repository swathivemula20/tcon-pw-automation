import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from "@computershare.cct/cs-playwright-test-framework/reporting";
import { expect } from "@playwright/test";
import { assert } from "console";

// IMPORTANT: side-effect imports so @CSPage decorators execute and PageRegistry can find them
import { TCWHomePage } from "../pages/TCWHomePage";
import { TCWInquiryPage } from "../pages/TCWInquiryPage";

@StepDefinitions
export class SubmitInquirySteps {
  @Page("tcw-home")
  public readonly homePage!: TCWHomePage;

  @Page("tcw-inquiry")
  public inquiryPage!: TCWInquiryPage;

  public newPage: any;

  @CSBDDStepDef("I click on the Link Submit or View Inquiries")
  public async clickOnSubmitOrViewInquiries(): Promise<void> {
    this.inquiryPage = await this.homePage.clickSubmitLink(); // IMPORTANT: click from HOME page (the link lives there)
  }

  @CSBDDStepDef("Trust Connect title is visible on the page")
  public async TrustConnectTitleIsVisibleOnThePage(): Promise<void> {
    // Verify the page is displayed
    const isDisplayed = await this.inquiryPage.tcaTitleIsVisibleOnThePage();
    assert(isDisplayed, "Trust Connect title is NOT visible on the page");
    CSReporter.pass("Trust Connect title is visible on the page");
  }

  //paste 2

  //paste 3
  @CSBDDStepDef("Purple Submit Inquiry button is visible")
  public async purpleSubmitInquiryButtonIsVisible(): Promise<void> {
    // Verify the page is displayed
    const isDisplayed = await this.inquiryPage.purpleSubmitInquiryButtonIsVisible();
    assert(isDisplayed, "Purple Submit Inquiry button is not visible");
    CSReporter.pass("Purple Submit Inquiry button is visible");
  }

  //4

  @CSBDDStepDef("Copyright text \"©2026 Computershare Limited. All rights reserved.\" is displayed at the bottom")
  public async copyrighttext2026ComputershareisDisplayed(): Promise<void> {

    // Verify the page is displayed
    const isDisplayed = await this.inquiryPage.copyrighttext2026ComputershareisDisplayed();
    assert(isDisplayed, "Copyright text -©2026 Computershare Limited-All rights reserved. is not displayed at the bottom");
    CSReporter.pass("Copyright text -©2026 Computershare Limited-All rights reserved. is displayed at the bottom");
  }

  //5
  @CSBDDStepDef("Privacy Policy link is displayed in the footer")
  public async privacyPolicyLinkIsDisplayedInTheFooter(): Promise<void> {

    // Verify the page is displayed
    const isDisplayed = await this.inquiryPage.privacyPolicyLinkIsDisplayedInTheFooter();
    assert(isDisplayed, "Privacy Policy link is not displayed in the footer");
    CSReporter.pass("Privacy Policy link is displayed in the footer");
  }

  //6

  @CSBDDStepDef("Terms and Conditions link is displayed in the footer")
  public async termsAndConditionsLinkIsDisplayedInTheFooter(): Promise<void> {

    // Verify the page is displayed
    const isDisplayed = await this.inquiryPage.termsAndConditionsLinkIsDisplayedInTheFooter();
    assert(isDisplayed, "Terms and Conditions link is not displayed in the footer");
    CSReporter.pass("Terms and Conditions link is displayed in the footer");
  }

  @CSBDDStepDef("Get help from your Relationship Team page is displayed")
  public async getethelpfromyourRelationshipTeampageisdisplayed(): Promise<void> {
    // Verify the page is displayed
    const isDisplayed = await this.inquiryPage.relationShipManagerPageDisplayed();
    assert(isDisplayed, "Get help from your Relationship Team page is NOT displayed");
    CSReporter.pass("Get help from your Relationship Team page is displayed");
  }
}