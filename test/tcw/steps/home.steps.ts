import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWHomePage } from "../pages/TCWHomePage";
import { expect } from "@playwright/test";

@StepDefinitions
export class HomeSteps{

    @Page("tcw-home")
    private homePage!: TCWHomePage;
  
     @CSBDDStepDef("I validate the Home Page is displayed with {string[]}")
    async validateHomePageIsDisplayed(appAccess: string[]) {
        CSReporter.info('Validating the Home Page is displayed with correct universal elements');
        // TODO: Implement validation steps
        expect(this.homePage.cpuLogo.isVisible()).toBeTruthy();
        expect(this.homePage.trustConnectLogo.isVisible()).toBeTruthy();
        expect(this.homePage.logoutButton.isVisible()).toBeTruthy();
        expect(this.homePage.techSupportLabel.isVisible()).toBeTruthy();
        expect(this.homePage.techSupportLabel.isVisible()).toBeTruthy();
        expect(this.homePage.techSupportHelpLink.isVisible()).toBeTruthy();

        CSReporter.pass('Home Page is displayed with correct universal elements');
        
        expect(this.homePage.fullNameText.innerText).toContain(appAccess[0]);
        expect(this.homePage.tesourcesLabelText.innerHTML).toContain(appAccess[1]);
        expect(this.homePage.techSupportEmailLabel.innerText).toContain(appAccess[2]);
        expect(this.homePage.techSupportPhoneLabel.innerText).toContain(appAccess[3]);
        expect(this.homePage.inquiriesLeadTextLabel.innerText).toContain(appAccess[4]);
        expect(this.homePage.clientInquiriesLink.innerText).toContain(appAccess[5]);
        expect(this.homePage.relationshipTeamLabel.innerText).toContain(appAccess[6]);
        CSReporter.pass('Home Page is displayed with correct user specific elements');
    }
}