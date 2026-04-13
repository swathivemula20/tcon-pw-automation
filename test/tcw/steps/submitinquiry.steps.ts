import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from "@computershare.cct/cs-playwright-test-framework/reporting";
import { expect } from "@playwright/test";
import type { DataTable } from "@cucumber/cucumber";

// IMPORTANT: side-effect imports so @CSPage decorators execute and PageRegistry can find them
import { TCWHomePage } from "../pages/TCWHomePage";
import { TCWInquiryPage } from "../pages/TCWInquiryPage";
import { faker } from "@faker-js/faker/locale/global";

@StepDefinitions
export class SubmitInquirySteps {
  @Page("tcw-home")
  public homePage: TCWHomePage = new TCWHomePage();

  @Page("tcw-inquiry")
  public inquiryPage!: TCWInquiryPage;

  paragraph = faker.word.words(2);
  sentence = faker.word.words(2);

  public newPage: any;

  private clientInquiriesTableHeaders: string[] = [];

  @CSBDDStepDef("I click on the Link Submit or View Inquiries")
  public async clickOnSubmitOrViewInquiries(): Promise<void> {
    this.homePage = new TCWHomePage();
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
    const isOpen = await this.inquiryPage.submitInquiryRelationshipTeamPopupIsOpen();
    expect(isOpen).toBeTruthy();
    CSReporter.pass("Submit an Inquiry button clicked and popup is open");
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
    const headerCount = (await this.inquiryPage.getClientInquiriesTableHeaders()).length;
    expect(headerCount).toBeGreaterThan(0);
    CSReporter.pass("Client Inquiries table contains a header row");
  }

    @CSBDDStepDef("I select {string} from the Inquiry Topic dropdown")
  public async iSelectFromTheInquiryTopicDropdown(option: string): Promise<void> {
    await this.inquiryPage.selectInquiryTopic(option);
    CSReporter.pass(`Selected "${option}" from the Inquiry Topic dropdown`);
  }

    @CSBDDStepDef("I select {string} from the Deal dropdown")
  public async iSelectFromTheDealDropdown(option: string): Promise<void> {
    await this.inquiryPage.selectDeal(option);
    CSReporter.pass(`Selected "${option}" from the Deal dropdown`);
  }

    @CSBDDStepDef("I enter text in the Inquiry Details text area")
  public async iEnterInTheInquiryDetailsTextArea(): Promise<void> {
    await this.inquiryPage.enterInquiryDetails();
    CSReporter.pass(`Entered text in the Inquiry Details text area`);
  }
  @CSBDDStepDef("I click on the Submit button")
  public async iClickOnTheSubmitButton(): Promise<void> {
    await this.inquiryPage.submitButton.click();
    CSReporter.pass(`Clicked on the Submit button`);
  }

  @CSBDDStepDef("a confirmation message {string} should be displayed")
  public async aConfirmationMessageShouldBeDisplayed(message: string): Promise<void> {
    const isDisplayed = await this.inquiryPage.confirmationMessageIsDisplayed(message);
    expect(isDisplayed).toBeTruthy();
    CSReporter.pass(`Confirmation message "${message}" is displayed`);
  }

   @CSBDDStepDef("I click on the request Id to validate the details of the submitted inquiry")
  public async iClickOnTheRequestIdToValidateTheDetailsOfTheSubmittedInquiry(): Promise<void> {
    await this.inquiryPage.clickAndValidateOnRequestId();
    CSReporter.pass("Clicked on the request Id to validate the details of the submitted inquiry");
  }


  @CSBDDStepDef("the table should contain at least 1 data column")
  public async theTableShouldContainAtLeastOneDataColumn(): Promise<void> {
    const headerCount = (await this.inquiryPage.getClientInquiriesTableHeaders()).length;
    expect(headerCount).toBeGreaterThan(0);
    CSReporter.pass(`Client Inquiries table has ${headerCount} column(s)`);
  }

  @CSBDDStepDef("I read the table headers")
  public async iReadTheTableHeaders(): Promise<void> {
    this.clientInquiriesTableHeaders = await this.inquiryPage.getClientInquiriesTableHeaders();
    CSReporter.info(`Read ${this.clientInquiriesTableHeaders.length} table header(s)`);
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