import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCALoginPage } from "../pages/TCALoginPage";
import { TCAHomePage } from "../pages/TCAHomePage";

@StepDefinitions
export class LoginSteps{
   
    @Page("tca-login")
    private readonly loginPage!: TCALoginPage;

    @Page("tca-home")
    private homePage!: TCAHomePage;

    @CSBDDStepDef("I navigate to the TCA")
    async navigateToTCA() {
        CSReporter.info('Navigating to TCA application');
        await this.loginPage.navigate();
        CSReporter.pass('Navigated to TCA application');
    }

  
     @CSBDDStepDef("I login to TCA with user {string} and password {string}")
    async loginWithUserDetails(username: string, password: string) {
        CSReporter.info(`Logging in with username: ${username}`);
        await this.loginPage.enterUsername(username);
        await this.loginPage.enterPassword(password);
        this.homePage = await this.loginPage.clickLoginButton();
        CSReporter.pass('Login successful');
    }

}
