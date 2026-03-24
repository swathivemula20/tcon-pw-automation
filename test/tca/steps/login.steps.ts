import { Context, CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCALoginPage } from "../pages/TCALoginPage";
import { TCAHomePage } from "../pages/TCAHomePage";
import { CPUPasswordGenerator } from "../../../tools/cpuPasswordGenerator";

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
  
     @CSBDDStepDef("I login to TCA with CPU user {string}")
    async loginWithCPUUser(username: string) {
        this.loginWithUserDetails(username, CPUPasswordGenerator.generateCPUPassword());
    }
  
     @CSBDDStepDef("I login to TCA with user {string} and password {string}")
    async loginWithUserDetails(username: string, password: string) {
        CSReporter.info('Logging in with provided credentials');
        await this.loginPage.enterUsername(username);
        await this.loginPage.enterPassword(password);
        this.homePage = await this.loginPage.clickLoginButton();
        CSReporter.pass('Login successful');
    }

    @CSBDDStepDef("I log out of Trust Connect Admin")
    async clickLogoutButton(){
        CSReporter.debug("Clicking on the logout button.");
        await this.homePage.logoutButton.click();
        await this.homePage.logoutButton.waitForDetached();
        // Clear the cookies so we can login again
    }
}
