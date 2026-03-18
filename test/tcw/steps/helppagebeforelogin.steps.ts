import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWLandingPage } from "../pages/TCWLandingPage";
import { TCWHelpPageBeforeLogin } from "../pages/TCWHelpPageBeforeLogin";
import { expect } from "@playwright/test";

@StepDefinitions
export class HelpPageBeforeLoginSteps{
    
    @Page("tcw-landing")
    private landingPage!: TCWLandingPage;

    @Page("tcw-help-before-login")
    private helpPage!: TCWHelpPageBeforeLogin;


    @CSBDDStepDef("I navigate to the TCW landing page")
    async navigateToTCWLandingPage() {
        CSReporter.info('Navigating to TCW landing page');
        await this.landingPage.navigate();
        CSReporter.pass('Navigated to TCW landing page');
    }

    @CSBDDStepDef("I click on the TCW Help button")
    async clickOnTheTCWHelpButtonAndNavigateToHelpPage() {
        CSReporter.info('Clicking on the TCW Help button and navigating to the Help page');
        await this.landingPage.clickHelpButton();
        CSReporter.pass('Navigated to the TCW Help Page Before Login');
    }


    @CSBDDStepDef("the Help page should load successfully")
    async validateHelpPageTitle() {
        CSReporter.info('Validating the Help Page Title');
       expect.soft(this.helpPage.helpPageTitle.isVisible()).toBeTruthy();
        CSReporter.pass('Help Page Title is visible');
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail'); // Should end the test if we find a fail.
        CSReporter.pass('Validated the Help Page Title in the Help page');
    }

    @CSBDDStepDef("I should see the Contact Us information on the Help page")
    async validateContactUsInformation() {
        CSReporter.info('Validating the Contact Us information is displayed correctly in the Help page');
        expect.soft(this.helpPage.contactUsHeading.isVisible()).toBeTruthy();
        expect.soft(this.helpPage.contactUsCPUTrustSupportText.isVisible()).toBeTruthy();
        expect.soft(this.helpPage.contactUsCPUTrustSupportPhoneText.isVisible()).toBeTruthy();
        expect.soft(this.helpPage.contactUsCPUTrustSupportEmailText.isVisible()).toBeTruthy();
        CSReporter.pass('Contact Us information is displayed correctly in the Help page'); 
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Home Page is displayed with correct user specific elements');  
    }

}

