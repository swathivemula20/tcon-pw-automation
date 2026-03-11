import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from "@computershare.cct/cs-playwright-test-framework/reporting";
import { expect } from "@playwright/test";
import type { DataTable } from "@cucumber/cucumber";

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

  private clientInquiriesTableHeaders: string[] = [];

  @CSBDDStepDef("I click on the Link Submit or View Inquiries")
  public async clickOnSubmitOrViewInquiries(): Promise<void> {
    this.inquiryPage = await this.homePage.clickSubmitLink(); // IMPORTANT: click from HOME page (the link lives there)
  }

  @CSBDDStepDef("Trust Connect title is visible on the page")
  public async TrustConnectTitleIsVisibleOnThePage(): Promise<void> {
    // Verify the page is displayed
    const isDisplayed = await this.inquiryPage.tcaTitleIsVisibleOnThePage();
    expect(isDisplayed).toBeTruthy();
    CSReporter.pass("Trust Connect title is visible on the page");
  }

  //paste 2

  //paste 3
  @CSBDDStepDef("Purple Submit Inquiry button is visible")
  public async purpleSubmitInquiryButtonIsVisible(): Promise<void> {
    // Verify the page is displayed
    const isDisplayed = await this.inquiryPage.purpleSubmitInquiryButtonIsVisible();
    expect(isDisplayed).toBeTruthy();
    CSReporter.pass("Purple Submit Inquiry button is visible");
  }

  //4

  @CSBDDStepDef("Copyright text \"©2026 Computershare Limited. All rights reserved.\" is displayed at the bottom")
  public async copyrighttext2026ComputershareisDisplayed(): Promise<void> {

    // Verify the page is displayed
    const isDisplayed = await this.inquiryPage.copyrighttext2026ComputershareisDisplayed();
    expect(isDisplayed).toBeTruthy();
    CSReporter.pass("Copyright text -©2026 Computershare Limited-All rights reserved. is displayed at the bottom");
  }

  //5
  @CSBDDStepDef("Privacy Policy link is displayed in the footer")
  public async privacyPolicyLinkIsDisplayedInTheFooter(): Promise<void> {

    // Verify the page is displayed
    const isDisplayed = await this.inquiryPage.privacyPolicyLinkIsDisplayedInTheFooter();
    expect(isDisplayed).toBeTruthy();
    CSReporter.pass("Privacy Policy link is displayed in the footer");
  }

  //6

  @CSBDDStepDef("Terms and Conditions link is displayed in the footer")
  public async termsAndConditionsLinkIsDisplayedInTheFooter(): Promise<void> {

    // Verify the page is displayed
    const isDisplayed = await this.inquiryPage.termsAndConditionsLinkIsDisplayedInTheFooter();
    expect(isDisplayed).toBeTruthy();
    CSReporter.pass("Terms and Conditions link is displayed in the footer");
  }

  @CSBDDStepDef("I click on Submit and Inquiry button")
  public async iClickOnSubmitAndInquiryButton(): Promise<void> {
    await this.inquiryPage.clickSubmitAnInquiryButton();
    CSReporter.pass("Submit an Inquiry button clicked");
  }

  @CSBDDStepDef("Submit an inquiry to your Relationship Team pop up open")
  public async submitAnInquiryToYourRelationshipTeamPopUpOpen(): Promise<void> {
    const isOpen = await this.inquiryPage.submitInquiryRelationshipTeamPopupIsOpen();
    expect(isOpen).toBeTruthy();
    CSReporter.pass("Submit an inquiry to your Relationship Team popup is open");
  }

  @CSBDDStepDef("Get help from your Relationship Team page is displayed")
  public async getethelpfromyourRelationshipTeampageisdisplayed(): Promise<void> {
    // Verify the page is displayed
    const isDisplayed = await this.inquiryPage.relationShipManagerPageDisplayed();
    expect(isDisplayed).toBeTruthy();
    CSReporter.pass("Get help from your Relationship Team page is displayed");
  }

  @CSBDDStepDef("the Client Inquiries table should be present")
  public async theClientInquiriesTableShouldBePresent(): Promise<void> {
    const isPresent = await this.inquiryPage.clientInquiriesTableIsPresent();
    expect(isPresent).toBeTruthy();
    CSReporter.pass("Client Inquiries table is present");
  }

  @CSBDDStepDef("the table should contain a header row")
  public async theTableShouldContainAHeaderRow(): Promise<void> {
    const hasHeaderRow = await this.inquiryPage.clientInquiriesTableHasHeaderRow();
    expect(hasHeaderRow).toBeTruthy();
    CSReporter.pass("Client Inquiries table contains a header row");
  }

  @CSBDDStepDef("the table should contain at least 1 data column")
  public async theTableShouldContainAtLeastOneDataColumn(): Promise<void> {
    const headerCount = await this.inquiryPage.getClientInquiriesTableHeaderCount();
    expect(headerCount).toBeGreaterThan(0);
    CSReporter.pass(`Client Inquiries table has ${headerCount} column(s)`);
  }

  @CSBDDStepDef("I read the table headers")
  public async iReadTheTableHeaders(): Promise<void> {
    this.clientInquiriesTableHeaders = await this.inquiryPage.getClientInquiriesTableHeaders();
    expect(this.clientInquiriesTableHeaders.length).toBeGreaterThan(0);
    CSReporter.pass(`Read ${this.clientInquiriesTableHeaders.length} table header(s)`);
  }

  @CSBDDStepDef("the table headers should match in order:")
  public async theTableHeadersShouldMatchInOrder(expectedHeadersTable: DataTable): Promise<void> {
    const expectedHeaders = expectedHeadersTable
      .raw()
      .map((row) => (row?.[0] ?? "").replace(/\s+/g, " ").trim())
      .filter((header) => header.length > 0);

    const actualHeaders = (this.clientInquiriesTableHeaders.length > 0
      ? this.clientInquiriesTableHeaders
      : await this.inquiryPage.getClientInquiriesTableHeaders())
      .map((header) => header.replace(/\s+/g, " ").trim());

    expect(actualHeaders.length).toBe(expectedHeaders.length);
    for (let index = 0; index < expectedHeaders.length; index++) {
      expect(actualHeaders[index]).toContain(expectedHeaders[index]);
    }
    CSReporter.pass("Table headers match expected order");
  }

  @CSBDDStepDef("the pagination section should be visible")
  public async thePaginationSectionShouldBeVisible(): Promise<void> {
    const isVisible = await this.inquiryPage.paginationSectionIsVisible();
    expect(isVisible).toBeTruthy();
    CSReporter.pass("Pagination section is visible");
  }

  @CSBDDStepDef("the {string} and {string} buttons should be visible")
  public async thePreviousAndNextButtonsShouldBeVisible(previousLabel: string, nextLabel: string): Promise<void> {
    const previousVisible = await this.inquiryPage.paginationPreviousButtonIsVisible();
    const nextVisible = await this.inquiryPage.paginationNextButtonIsVisible();
    expect(previousVisible).toBeTruthy();
    expect(nextVisible).toBeTruthy();
    CSReporter.pass(`${previousLabel} and ${nextLabel} buttons are visible`);
  }
}