import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCALoginPage } from "../pages/TCALoginPage";
import { TCAHomePage } from "../pages/TCAHomePage";

@StepDefinitions
export class LoginSteps{
   
    @Page("tcw-login")
    private loginPage!: TCALoginPage;

    @Page("tcw-home")
    private homePage!: TCAHomePage;

    @CSBDDStepDef("I navigate to the TCA")
    async navigateToTCW() {
        CSReporter.info('Navigating to TCW application');
        await this.loginPage.navigate();
        CSReporter.pass('Navigated to TCW application');
    }

  

     @CSBDDStepDef("I login with user {string} and password {string}")
    async loginWithCredentials(username: string, password: string) {
        CSReporter.info(`Logging in with username: ${username}`);
        await this.loginPage.enterUsername(username);
        await this.loginPage.enterPassword(password);
        this.homePage = await this.loginPage.clickLoginButton();
        CSReporter.pass('Login successful');
    }
}
