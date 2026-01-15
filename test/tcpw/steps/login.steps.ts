import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWLandingPage } from "../pages/tcw/TCWLandingPage";
import { TCWLoginPage } from "../pages/tcw/TCWLoginPage";
import { TCWHomePage } from "../pages/tcw/TCWHomePage";

@StepDefinitions
export class LoginSteps{
    
    landingPage!: TCWLandingPage;
    private loginPage!: TCWLoginPage;
    private homePage!: TCWHomePage;

    @CSBDDStepDef('I navigate to the TCW home page')
    async navigateToTCW() {
        CSReporter.info('Navigating to TCW application');
        await this.landingPage.navigate();
        CSReporter.pass('Navigated to TCW application');
    }

    @CSBDDStepDef('I click on the Login button ')
    async clickOnLoginButton() {
        CSReporter.info('Clicking on the login button');
        this.loginPage = await this.landingPage.clickLoginButton();
        CSReporter.pass('Navigated to the TCW Login Page');
    }

     @CSBDDStepDef('I login with user {string} and password {string}')
    async loginWithCredentials(username: string, password: string) {
        CSReporter.info(`Logging in with username: ${username}`);
        await this.loginPage.enterUsername(username);
        await this.loginPage.enterPassword(password);
        this.homePage = await this.loginPage.clickNextButton();
        CSReporter.pass('Login successful');
    }
}
