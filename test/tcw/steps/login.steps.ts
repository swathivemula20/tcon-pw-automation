import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWLandingPage } from "../pages/TCWLandingPage";
import { TCWLoginPage } from "../pages/TCWLoginPage";
import { TCWHomePage } from "../pages/TCWHomePage";
import { expect } from "@playwright/test";
import { clickWithHighlight, isVisibleWithHighlight } from "../utils/uiHelpers";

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

    @CSBDDStepDef("I click on the OK button")
    async clickOnOkButton() {
        CSReporter.info('Dismissing pre-login pop-up (OK/DONE)');
        const isPopupVisible = await this.landingPage.publicNewsDoneButton.isVisibleWithTimeout(5000);
        if (isPopupVisible) {
            await clickWithHighlight(this.landingPage.publicNewsDoneButton, (this.landingPage as any).page);
            CSReporter.pass('Pre-login pop-up dismissed');
            return;
        }
        CSReporter.pass('Pre-login pop-up was not displayed');
    }

    @CSBDDStepDef("I click on the Login button")
    async clickOnLoginButton() {
        CSReporter.info('Clicking on the login button');
        this.loginPage = await this.landingPage.clickLoginButton();
        CSReporter.pass('Navigated to the TCW Login Page');
    }

     @CSBDDStepDef("I login with user {string} and password {string}")
    async loginWithCredentials(username: string, password: string) {
        const passwordLength = password?.length ?? 0;
        const maskedPassword = passwordLength > 0 ? '*'.repeat(Math.min(passwordLength, 8)) : '<empty>';
        const shouldPrintFullCredentials = (process.env.DEBUG_CREDENTIALS ?? '').toLowerCase() === 'true';

        if (shouldPrintFullCredentials) {
            // WARNING: Do NOT enable DEBUG_CREDENTIALS in shared logs/CI; this prints secrets.
            // Set DEBUG_CREDENTIALS=true only for local debugging.
            // eslint-disable-next-line no-console
            console.log(`[DEBUG][TCW] Login credentials => Username: ${username} | Password: ${password}`);
            CSReporter.info(`[DEBUG][TCW] Logging in with username: ${username} (password len=${passwordLength})`);
        } else {
            // eslint-disable-next-line no-console
            console.log(`[DEBUG][TCW] Login username: ${username} | Password: ${maskedPassword} (len=${passwordLength})`);
            CSReporter.info(`Logging in with username: ${username} (password len=${passwordLength})`);
        }

        await this.loginPage.enterUsername(username);
        await this.loginPage.enterPassword(password);
        this.homePage = await this.loginPage.clickNextButton();
        CSReporter.pass('Login successful');
    }
    @CSBDDStepDef("Validate the Public PreLogin news")
    async validatePublicNewsPreLogin() {
        const page = (this.landingPage as any).page;
        expect.soft(await isVisibleWithHighlight(this.landingPage.publicNewsContent, page)).toBeTruthy();
        await clickWithHighlight(this.landingPage.publicNewsDoneButton, page);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Public News Content is visible');
    }
   
@CSBDDStepDef("Validate the Public PreLogin news hide in Trustconnect")
    async validatePublicNewsPreLoginHidden() {
         expect.soft(this.landingPage.publicNewsContent.isHidden()).toBeTruthy();
            expect.soft(await isVisibleWithHighlight(this.landingPage.loginButton, (this.landingPage as any).page)).toBeTruthy();
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Public News Content is hidden');
    }
   
}
