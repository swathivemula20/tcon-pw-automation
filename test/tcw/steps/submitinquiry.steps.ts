import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from "@computershare.cct/cs-playwright-test-framework/reporting";
import { expect } from "@playwright/test";

// IMPORTANT: side-effect imports so @CSPage decorators execute and PageRegistry can find them
//  import "../pages/TCWHomePage";
// import "../pages/TCWInquiryPage";
import { TCWHomePage } from "../pages/TCWHomePage";
import { TCWInquiryPage } from "../pages/TCWInquiryPage";

// Use type-only imports for typing (won’t affect runtime)
//import type { TCWHomePage } from "../pages/TCWHomePage";
//import type { TCWInquiryPage } from "../pages/TCWInquiryPage";

@StepDefinitions
<<<<<<< HEAD
export class SubmitInquirySteps {
  @Page("tcw-home")
  public readonly homePage!: TCWHomePage;

  @Page("tcw-inquiry")
  public readonly inquiryPage!: TCWInquiryPage;

  public newPage: any;

  @CSBDDStepDef("I click on the Link Submit or View Inquiries")
  public async clickOnSubmitOrViewInquiries(): Promise<void> {
    await this.homePage.waitForPageReady();

    const currentPage = this.homePage.getPage();
    const context = currentPage.context();

    CSReporter.info("Clicking Submit or View Inquiries link and waiting for new tab...");

    const [newPage] = await Promise.all([
      context.waitForEvent("page"),
      this.homePage.clickSubmitLink(), // IMPORTANT: click from HOME page (the link lives there)
    ]);

    if (!newPage) {
      throw new Error("New tab did not open after clicking Submit or View Inquiries.");
=======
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
>>>>>>> efb9345be4d20c9359e87dbeb2d4f7da7b9148c1
    }

    this.newPage = newPage;

    // Optional but helps you SEE the tab switch in headed mode
    await this.newPage.bringToFront();

    await this.newPage.waitForLoadState("domcontentloaded");
    await this.newPage.waitForLoadState("networkidle");

    CSReporter.pass("Clicked Submit or View Inquiries and new tab opened");
  }

  @CSBDDStepDef("Submitted Inquires page is displayed with new tab")
  public async submittedInquiresPageIsDisplayedWithNewTab(): Promise<void> {
    if (!this.newPage) throw new Error("New tab not available.");

    const title = this.newPage.locator("h2", { hasText: "Submitted Inquiries" });
    await expect(title).toBeVisible();

    CSReporter.pass("Submitted Inquiries page is displayed in the new tab");
  }

  @CSBDDStepDef("Trust Connect title is visible on the page")
  public async trustConnectTitleIsVisibleOnThePage(): Promise<void> {
    if (!this.newPage) throw new Error("New tab not available.");

    // TrustConnect™ appears in the header; match without caring about ™
    const trustConnect = this.newPage.locator("header").getByText(/TrustConnect/i);
    await expect(trustConnect).toBeVisible();

    CSReporter.pass("Trust Connect title is visible on the page");
  }

  @CSBDDStepDef("Trust Connect title is NOT visible on the page")
  public async trustConnectTitleIsNotVisibleOnThePage(): Promise<void> {
    if (!this.newPage) throw new Error("New tab not available.");

    const trustConnect = this.newPage.getByText(/TrustConnect/i);
    await expect(trustConnect).toHaveCount(0);

    CSReporter.pass("Trust Connect title is NOT visible on the page");
  }
}