import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWLandingPage } from "../pages/TCWLandingPage";
import { TCWLoginPage } from "../pages/TCWLoginPage";
import { TCWHomePage } from "../pages/TCWHomePage";

@StepDefinitions
export class LoginSteps{
    
    @Page("tcw-landing")
    landingPage!: TCWLandingPage;

    @Page("tcw-login")
    private loginPage!: TCWLoginPage;

    @Page("tcw-home")
    private homePage!: TCWHomePage;

    @CSBDDStepDef("I navigate to the TCW")
    async navigateToTCW() {
        CSReporter.info('Navigating to TCW application');
        await this.landingPage.navigate();
        CSReporter.pass('Navigated to TCW application');
    }

    @CSBDDStepDef("I click on the Login button")
    async clickOnLoginButton() {
        CSReporter.info('Clicking on the login button');
        this.loginPage = await this.landingPage.clickLoginButton();
        CSReporter.pass('Navigated to the TCW Login Page');
    }

     @CSBDDStepDef("I login with user {string} and password {string}")
    async loginWithCredentials(username: string, password: string) {
        CSReporter.info(`Logging in with username: ${username}`);
        await this.loginPage.enterUsername(username);
        await this.loginPage.enterPassword(password);
        this.homePage = await this.loginPage.clickNextButton();
        CSReporter.pass('Login successful');
    }
    
     @CSBDDStepDef("I click on the Link Submit or View Inquiries")
  public async clickOnSubmitOrViewInquiries(): Promise<void> {
    CSReporter.info("Clicking Submit or View Inquiry link");
    await this.loginPage.clickSubmitLink();
    CSReporter.pass("Clicked on Submit or View Inquiry link");
  }

  @CSBDDStepDef("Submitted Inquires page is displayed with new tab")
  public async submittedInquiresPageIsDisplayedWithNewTab(): Promise<void> {
    await this.loginPage.submitInquiryPagesDisplayed();
    CSReporter.pass("Submitted Inquires page is displayed with new tab");
  }

   @CSBDDStepDef("I click on the Inquiry ID link")
  public async clickontheInquiryIDlink(): Promise<void> {
    await this.loginPage.clickontheInquiryIDlink();
    CSReporter.pass("clicked on the Inquiry ID link");
  }
}
