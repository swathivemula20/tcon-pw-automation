import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWLandingPage } from "../pages/TCWLandingPage";
import { TCWLoginPage } from "../pages/TCWLoginPage";
import { TCWHomePage } from "../pages/TCWHomePage";
import { expect } from "@playwright/test";
import { TCWHelpPageBeforeLogin } from "../pages/TCWHelpPageBeforeLogin";

@StepDefinitions
export class LoginSteps{
    
    @Page("tcw-landing")
    landingPage!: TCWLandingPage;

    @Page("tcw-login")
    private loginPage!: TCWLoginPage;

    @Page("tcw-home")
    private homePage!: TCWHomePage;

    @Page("tcw-help-before-login")
    private helpPage!: TCWHelpPageBeforeLogin;

    @CSBDDStepDef("I navigate to the TCW")
    async navigateToTCW() {
        CSReporter.info('Navigating to TCW application');
        await this.landingPage.navigate();
        CSReporter.pass('Navigated to TCW application');
    }

    @CSBDDStepDef("I dismiss the pre-login Public News pop-up if it exists")
    async clickOnOkButton() {
        CSReporter.info('Dismissing pre-login pop-up (OK/DONE)');
        const isPopupVisible = await this.landingPage.publicNewsDoneButton.isVisible().catch(() => false);
        if (isPopupVisible) {
            await this.landingPage.publicNewsDoneButton.click();
            CSReporter.pass('Pre-login pop-up dismissed');
            return;
        }
        CSReporter.info('Pre-login pop-up was not displayed');
    }

    @CSBDDStepDef("I click on the Login button")
    async clickOnLoginButton() {
        CSReporter.info('Clicking on the login button');
        this.loginPage = await this.landingPage.clickLoginButton();
        CSReporter.pass('Navigated to the TCW Login Page');
    }

     @CSBDDStepDef("I login with user {string} and password {string}")
    async loginWithCredentials(username: string, password: string) {
        CSReporter.info('Logging in with provided credentials');

        await this.loginPage.enterUsername(username);
        await this.loginPage.enterPassword(password);
        this.homePage = await this.loginPage.clickNextButton();
        CSReporter.pass('Login successful');
    }
    @CSBDDStepDef("Validate the Public PreLogin news")
    async validatePublicNewsPreLogin() {
        expect.soft(await this.landingPage.publicNewsContent.isVisible()).toBeTruthy();
        await this.landingPage.publicNewsDoneButton.click();
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Public News Content is visible');
    }
   
@CSBDDStepDef("Validate the Public PreLogin news hide in Trustconnect")
    async validatePublicNewsPreLoginHidden() {
        expect.soft(await this.landingPage.publicNewsContent.isHidden()).toBeTruthy();
        expect.soft(await this.landingPage.loginButton.isVisible()).toBeTruthy();
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Public News Content is hidden');
    }
   
    @CSBDDStepDef("I click on the Help button before login")
    async clickOnHelpButtonBeforeLogin() {
        CSReporter.info('Clicking on the help button');
       await this.landingPage.clickHelpButton();
        CSReporter.pass('Navigated to the TCW Help Page Before Login');
    }

        @CSBDDStepDef("Validate the Contact Us heading in the Help page")
    async validateContactUsHeading() {
        CSReporter.info('Validating the Contact Us heading in the Help page');
       expect.soft(this.helpPage.contactUsHeading.isVisible()).toBeTruthy();
        CSReporter.pass('Contact Us heading is visible in the Help page');
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail'); // Should end the test if we find a fail.
        CSReporter.pass('Validated the Contact Us heading in the Help page');
    }
    
    


}
