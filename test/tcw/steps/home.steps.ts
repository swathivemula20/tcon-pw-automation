import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWHomePage } from "../pages/TCWHomePage";
import { expect } from "@playwright/test";

@StepDefinitions
export class HomeSteps{

    @Page("tcw-home")
    homePage!: TCWHomePage;
  
     @CSBDDStepDef("I validate the Home Page is displayed for user {string}")
    async validateHomePageIsDisplayed(appAccess: string) {
        CSReporter.info('Validating the Home Page is displayed with correct universal elements');
        expect.soft(this.homePage.cpuLogo.isVisible()).toBeTruthy();
        expect.soft(this.homePage.trustConnectLogo.isVisible()).toBeTruthy();
        expect.soft(this.homePage.techSupportHelpLink.isVisible()).toBeTruthy();
        expect.soft(this.homePage.logoutButton.innerText).toContain("Logout");
        expect.soft(this.homePage.resourcesLabelText.innerHTML).toContain("Resources");
        expect.soft(this.homePage.techSupportLabel.innerText).toContain("Computershare Technical Support");
        expect.soft(this.homePage.techSupportEmailLabel.innerText).toContain("Email: trustconnectsupport@computershare.com");
        expect.soft(this.homePage.techSupportPhoneLabel.innerText).toContain("Phone: 1-800-344-5128");
        expect.soft(this.homePage.inquiriesLeadTextLabel.innerText).toContain("Need help with your portfolio or have a question for the Relationship Team?");
        expect.soft(this.homePage.clientInquiriesLink.innerText).toContain("Submit or View Inquiries");
        expect.soft(this.homePage.relationshipTeamLabel.innerText).toContain("My Relationship Team");
        expect.soft(this.homePage.copyrightLabel.isVisible()).toBeTruthy();
        expect.soft(this.homePage.termsConditionsLink.innerText).toContain("Terms and Conditions");
        expect.soft(this.homePage.privacyStatementLink.innerHTML).toContain("Privacy Statement");
        CSReporter.pass('Home Page is displayed with correct universal elements');
        
        expect.soft(this.homePage.fullNameText.innerText).toContain(appAccess[0]);
        CSReporter.pass('Home Page is displayed with correct user specific elements');
        expect(CSReporter.getCurrentTest()?.status).toBe('pass');
        
    }

    @CSBDDStepDef("I validate the Home Page contains the correct relationship managers {string[]}")
    async validateRelationshipManagers(managers: string[]) {
        CSReporter.info('Validating the Home Page is displayed with correct relationship managers');
        const managersInfo = await this.homePage.getAllRelationshipTeamMembersInfo();
        for (const managerDetail of managersInfo) {
            for(const manager of managers){
               expect.soft(managerDetail).toContain(manager);
            }
        }
        expect(CSReporter.getCurrentTest()?.status).toBe('pass');
        CSReporter.pass('Home Page contains the correct relationship managers');

    }

    @CSBDDStepDef("I validate the Home Page contains the correct app access cards {string[]}")
    async validateApplicationCards(applications: string[]) {
        CSReporter.info('Validating the Home Page is displayed with correct app access cards');

        const appCardsInfo = await this.homePage.getAllApplicationCardText();
        for (const application of applications) {
            switch(application) {
                case "Account Activity":
                    expect.soft(appCardsInfo).toContain("Account Information");
                    expect.soft(appCardsInfo).toContain("Account Activity");
                    expect.soft(appCardsInfo).toContain("View, filter, search, and export transactions and balances.");
                    break;
                case "Account Statements":
                    expect.soft(appCardsInfo).toContain("Account Information");
                    expect.soft(appCardsInfo).toContain("Account Statements");
                    expect.soft(appCardsInfo).toContain("View and download monthly, quarterly, or annual statements.");
                    break;
                case "CLO-ABL":
                    expect.soft(appCardsInfo).toContain("Portfolio Information");
                    expect.soft(appCardsInfo).toContain("CLO-ABL Direct");
                    expect.soft(appCardsInfo).toContain("Full suite of customizable data views and exports along with communications and self-service tools.");
                    break;
                case "Trade Settlement":
                    expect.soft(appCardsInfo).toContain("Account Information");
                    expect.soft(appCardsInfo).toContain("Trade Settlement");
                    expect.soft(appCardsInfo).toContain("Initiate and approve trades.");
                    break;
                case "Cash Movement":
                    expect.soft(appCardsInfo).toContain("Account Information");
                    expect.soft(appCardsInfo).toContain("Cash Movement");
                    expect.soft(appCardsInfo).toContain("Initiate and approve cash movement.");
                    break;
                default:
                    CSReporter.fail(`Application card validation for ${application} is not implemented.`);
                    return;
            }
        }
        expect.soft(appCardsInfo).toContain("Email");
        expect.soft(appCardsInfo).toContain("Computershare Secure Email");
        expect.soft(appCardsInfo).toContain("View and send secure emails.");
        expect(CSReporter.getCurrentTest()?.status).toBe('pass');
        CSReporter.pass('Home Page contains the correct application cards');
    }
}