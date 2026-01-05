import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { LoginPage } from "../pages/LoginPage";

@StepDefinitions
export class LoginSteps{
    @Page('falcon-login')
    private loginPage!: LoginPage;

    @CSBDDStepDef('I navigate to the Falcon home page')
    async loginToFalcon() {
        CSReporter.info('Navigating to Falcon application');
        await this.loginPage.navigate();
        CSReporter.pass('Navigated to Falcon application');
    }

     @CSBDDStepDef('I login with user {string} and password {string}')
    async loginWithCredentials(username: string, password: string) {
        CSReporter.info(`Logging in with username: ${username}`);
        await this.loginPage.login(username, password);
        CSReporter.pass('Login successful');
    }
}
