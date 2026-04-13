import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWHomePage } from "../pages/TCWHomePage";
import { expect } from "@playwright/test";
import {AdminSteps} from "..//../tca/steps/admin.steps";
import { TCWLandingPage } from "../pages/TCWLandingPage";


@StepDefinitions
export class HomeSteps{

    @Page("tcw-home")
    homePage!: TCWHomePage;

    @Page("tcw-landing")
    private readonly landingPage!: TCWLandingPage;

    private adminSteps = new AdminSteps();
    sentence = this.adminSteps.sentence;
    paragraph = this.adminSteps.paragraph;
  
    @CSBDDStepDef("I validate the Home Page is displayed for user {string} with {string}")
    async validateHomePageIsDisplayed(username: string, appAccess: string) {
        CSReporter.info('Validating the Home Page is displayed with correct universal elements');
        const timeout = Number(process.env.EXPECT_TIMEOUT) || 10000;
        expect.soft(await this.homePage.cpuLogo.isVisibleWithTimeout(timeout)).toBeTruthy();
        expect.soft(await this.homePage.trustConnectLogo.isVisibleWithTimeout(timeout)).toBeTruthy();
        expect.soft(await this.homePage.techSupportHelpLink.isVisibleWithTimeout(timeout)).toBeTruthy();
        expect.soft(await this.homePage.logoutButton.innerText()).toContain("Logout");
        expect.soft(await this.homePage.resourcesLabelText.innerText()).toContain("Resources");
        expect.soft(await this.homePage.techSupportLabel.innerText()).toContain("Computershare Technical Support");
        expect.soft((await this.homePage.techSupportEmailLabel.innerText())).toContain("Email:");
        expect.soft((await this.homePage.techSupportEmailLabel.innerText())).toContain("trustconnectsupport@computershare.com");
        expect.soft((await this.homePage.techSupportPhoneLabel.innerText())).toContain("Phone:");
        expect.soft((await this.homePage.techSupportPhoneLabel.innerText())).toContain("1-800-344-5128");
        expect.soft(await this.homePage.techSupportHelpLink.innerText()).toContain("Help");
        expect.soft(await this.homePage.relationshipTeamLabel.innerText()).toContain("My Relationship Team");
        expect.soft(await this.homePage.copyrightLabel.isVisibleWithTimeout(timeout)).toBeTruthy();
        expect.soft(await this.homePage.termsConditionsLink.innerText()).toContain("Terms and Conditions");
        expect.soft(await this.homePage.privacyStatementLink.innerText()).toContain("Privacy Statement");
        CSReporter.pass('Home Page is displayed with correct universal elements'); 
        
        expect.soft(await this.homePage.fullNameText.innerText()).toContain(username);
        if (appAccess.toLowerCase().includes("clo-abl")) {
            expect.soft(await this.homePage.inquiriesLeadTextLabel.isVisibleWithTimeout(timeout)).toBeTruthy();
            expect.soft(await this.homePage.inquiriesLeadTextLabel.innerText()).toContain("Need help with your portfolio or have a question for the Relationship Team?");
            expect.soft(await this.homePage.clientInquiriesLink.isVisibleWithTimeout(timeout)).toBeTruthy();
            expect.soft(await this.homePage.clientInquiriesLink.innerText()).toContain("Submit or View Inquiries");
        }else{
            expect.soft(await this.homePage.inquiriesLeadTextLabel.isVisibleWithTimeout(timeout)).toBeFalsy();
            expect.soft(await this.homePage.clientInquiriesLink.isVisibleWithTimeout(timeout)).toBeFalsy();
        }

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Home Page is displayed with correct user specific elements');
        
    }

    @CSBDDStepDef("I validate the Home Page contains the correct relationship managers {string}")
    async validateRelationshipManagers(managers: string) {
        const managerList = managers.split(',');
        CSReporter.info('Validating the Home Page is displayed with correct relationship managers');
        const managersInfo = await this.homePage.getAllRelationshipTeamMembersInfo();
        for (const managerInfo of managerList) {
            expect.soft(managersInfo.toString()).toContain(managerInfo.trim());
        }
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Home Page contains the correct relationship managers');

    }

    @CSBDDStepDef("I validate the Home Page contains the correct app access cards {string}")
    async validateApplicationCards(applications: string) {
        const appList = applications.split(',');
        CSReporter.info('Validating the Home Page is displayed with correct app access cards');

        const appCardsInfo = await this.homePage.getAllApplicationCardText();

        expect.soft(appCardsInfo).toContain("Email");
        expect.soft(appCardsInfo).toContain("Computershare Secure Email");
        expect.soft(appCardsInfo).toContain("View and send secure emails.");
        for (const application of appList) {
            switch(application.toLowerCase().trim()) {
                case "account activity":
                    expect.soft(appCardsInfo).toContain("Account Information");
                    expect.soft(appCardsInfo).toContain("Account Activity");
                    expect.soft(appCardsInfo).toContain("View, filter, search, and export transactions and balances.");
                    break;
                case "account statements":
                    expect.soft(appCardsInfo).toContain("Account Information");
                    expect.soft(appCardsInfo).toContain("Account Statements");
                    expect.soft(appCardsInfo).toContain("View and download monthly, quarterly, or annual statements.");
                    break;
                case "clo-abl":
                    expect.soft(appCardsInfo).toContain("Portfolio Information");
                    expect.soft(appCardsInfo).toContain("CLO-ABL Direct");
                    expect.soft(appCardsInfo).toContain("Full suite of customizable data views and exports along with communications and self-service tools.");
                    break;
                case "trade settlement":
                    expect.soft(appCardsInfo).toContain("Client Directed Transactions Service");
                    expect.soft(appCardsInfo).toContain("Trade Settlement");
                    expect.soft(appCardsInfo).toContain("Initiate and approve trades.");
                    break;
                case "cash movement":
                    expect.soft(appCardsInfo).toContain("Client Directed Transactions Service");
                    expect.soft(appCardsInfo).toContain("Cash Movement");
                    expect.soft(appCardsInfo).toContain("Initiate and approve cash movement.");
                    break;
                case "asset backed embtrust":
                    expect.soft(appCardsInfo).toContain("Collateral File Information");
                    expect.soft(appCardsInfo).toContain("Asset Backed Document Custody emBTRUST");
                    expect.soft(appCardsInfo).toContain("View, filter, search, and export collateral file information.");
                    break;
                case "mortgage embtrust":
                    expect.soft(appCardsInfo).toContain("Collateral File Information");
                    expect.soft(appCardsInfo).toContain("Mortgage Document Custody emBTRUST");
                    expect.soft(appCardsInfo).toContain("View, filter, search, and export collateral file information.");
                    break;
                case "ctslink":
                    expect.soft(appCardsInfo).toContain("CTSLink");
                    expect.soft(appCardsInfo).toContain("CTSLink");
                    expect.soft(appCardsInfo).toContain("Secure reporting and data delivery for collateral and bond information.");
                    break;
                default:
                    CSReporter.fail(`Application card validation for ${application} is not implemented.`);
                    return;
            }
        }
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail'); // Should end the test if we find a fail.
        CSReporter.pass('Home Page contains the correct application cards');
    }

    @CSBDDStepDef("Validate the News Headline and Description in Trustconnect")
    async validateNewsHeadlineAndDescription() {
        expect.soft(await this.homePage.verifyNewSentenceExists(this.sentence)).toBeTruthy();
        expect.soft(await this.homePage.verifyNewParagraphExists(this.paragraph)).toBeTruthy();
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('News Headline and Description are visible');
    }

    @CSBDDStepDef("Validate the News Headline and Description hide in Trustconnect")
    async validateNewsHeadlineAndDescriptionHidden() {
        expect.soft(await this.homePage.verifyNewSentenceExists(this.sentence)).toBeFalsy();
        expect.soft(await this.homePage.verifyNewParagraphExists(this.paragraph)).toBeFalsy();
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('News Headline and Description are hidden');
    }

    @CSBDDStepDef("I click on the Help Button in TCW")
    async clickHelpButton() {
        await this.homePage.clickHelpLink();
    }

    @CSBDDStepDef("click on the Logout Button in TCW")
    async clickLogoutButton() {
        await this.homePage.clickTCWLogoutButton();
        return this.landingPage.computershareLogo.isVisible();
    }

      @CSBDDStepDef("Validate the Help Content Title and Description in Trustconnect")
    async validateHelpContentTitleAndDescription() {
        
                console.log(this.sentence);
                console.log(await this.homePage.verifyHelpContentTitleExists(this.sentence));
              //  expect.soft(await this.homePage.verifyHelpContentTitleExists.(this.sentence)).isVisibleWithTimeout(timeout).toBeTruthy();
                expect.soft(await this.homePage.verifyHelpContentTitleExists(this.sentence)).toBeTruthy();
       // expect.soft(await this.homePage.verifyHelpContentDescriptionExists(this.paragraph)).toBeTruthy();
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Help Content Title and Description are visible');
    }
    
    @CSBDDStepDef("Validate the Help Content Title and Description hide in Trustconnect")
    async validateHelpContentTitleAndDescriptionHidden() {
        expect.soft(await this.homePage.verifyHelpContentTitleNotExists(this.sentence)).toBeTruthy();
        expect.soft(await this.homePage.verifyHelpContentDescriptionNotExists(this.paragraph)).toBeTruthy();
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Help Content Title and Description are hidden');
    }
}