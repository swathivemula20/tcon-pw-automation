import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCW401Page } from "../pages/TCW401Page";
import { expect } from "playwright/test";
import { TCWLandingPage } from "../pages/TCWLandingPage";
import { TCWLoginPage } from "../pages/TCWLoginPage";
import { TCWHomePage } from "../pages/TCWHomePage";
import { TCW402Page } from "../pages/TCW402Page";
import { TCW403Page } from "../pages/TCW403Page";


@StepDefinitions
export class ErrorSteps{ 

    @Page("tcw-login")
    private loginPage!: TCWLoginPage;

    @Page("tcw-landing")
    landingPage!: TCWLandingPage;

    @Page("tcw-401")
    private tcw401Page!: TCW401Page;

    @Page("tcw-402")
    private tcw402Page!: TCW402Page;

    @Page("tcw-403")
    private tcw403Page!: TCW403Page;


    // Step definitions for TCW 401 Error Page
    @CSBDDStepDef("I navigate to the TCW 401 page")
    async navigateTo401Page() {
        CSReporter.info('Navigating to TCW 401 page');
        await this.tcw401Page.open401Page();
        CSReporter.pass('Navigated to TCW 401 page');
    }

      
    @CSBDDStepDef("I validate the 401 error page is displayed with correct elements")
    async validate401PageIsDisplayed() {
        CSReporter.info('Validating the 401 error page is displayed with correct elements');
        expect.soft(await this.tcw401Page.error401Logo.waitForVisible());
        expect.soft(await this.tcw401Page.errorDescription.innerText()).toContain("401 Unauthorized");
        expect.soft(await this.tcw401Page.errorDescriptionContact.innerText()).toContain("Please contact us for assistance.");
        expect.soft(await this.tcw401Page.errorSupport.innerText()).toContain("Computershare Corporate Trust Support");
        expect.soft(await this.tcw401Page.errorSupportTimings.innerText()).toContain("Available from 8:00am - 5:00pm EST.");
        expect.soft(await this.tcw401Page.errorSupportTimingsPhone.innerText()).toContain("Phone: 1-800-344-5128");
        expect.soft(await this.tcw401Page.privacyLink.waitForVisible());
        expect.soft(await this.tcw401Page.termsAndConditionsLink.waitForVisible());


        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('TCW 401 Error Page is displayed with correct elements'); 
    }


    // Step definitions for TCW 402 Error Page
     @CSBDDStepDef("I navigate to the TCW 402 page")
    async navigateTo402Page() {
        CSReporter.info('Navigating to TCW 402 page');
        (await this.tcw402Page.open402Page()).waitForPageLoad;
        CSReporter.pass('Navigated to TCW 402 page');
    }

      
    @CSBDDStepDef("I validate the 402 error page is displayed with correct elements")
    async validate402PageIsDisplayed() {
        CSReporter.info('Validating the 402 error page is displayed with correct elements');
        expect.soft(await this.tcw402Page.error402Logo.waitForVisible());
        expect.soft(await this.tcw402Page.errorDescription.innerText()).toContain("402 Unauthorized");
        expect.soft(await this.tcw402Page.errorDescriptionContact.innerText()).toContain("Please contact us for assistance.");
        expect.soft(await this.tcw402Page.errorSupport.innerText()).toContain("Computershare Technical Support");
        expect.soft(await this.tcw402Page.errorSupportTimings.innerText()).toContain("Available from 8:00am - 5:00pm EST.");
        expect.soft(await this.tcw402Page.errorSupportTimingsPhone.innerText()).toContain("Phone: 1-800-344-5128");
        expect.soft(await this.tcw402Page.privacyLink.waitForVisible());
        expect.soft(await this.tcw402Page.termsAndConditionsLink.waitForVisible());
        

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('TCW 402 Error Page is displayed with correct elements'); 
    }



  // Step definitions for TCW 403 Error Page
     @CSBDDStepDef("I navigate to the TCW 403 page")
    async navigateTo403Page() {
        CSReporter.info('Navigating to TCW 403 page');
        (await this.tcw403Page.open403Page()).waitForPageLoad;
        CSReporter.pass('Navigated to TCW 403 page');
    }

      
    @CSBDDStepDef("I validate the 403 error page is displayed with correct elements")
    async validate403PageIsDisplayed() {
        CSReporter.info('Validating the 403 error page is displayed with correct elements');
        expect.soft(await this.tcw403Page.error403Logo.waitForVisible());
        expect.soft(await this.tcw403Page.errorDescription.innerText()).toContain("403 Unauthorized");
        expect.soft(await this.tcw403Page.errorDescriptionContact.innerText()).toContain("Please contact us for assistance.");
        expect.soft(await this.tcw403Page.errorSupport.innerText()).toContain("Computershare Technical Support");
        expect.soft(await this.tcw403Page.errorSupportTimings.innerText()).toContain("Available from 8:00am - 5:00pm EST.");
        expect.soft(await this.tcw403Page.errorSupportTimingsPhone.innerText()).toContain("Phone: 1-800-344-5128");
        // expect.soft(await this.tcw403Page.privacyLink.waitForVisible());
        // expect.soft(await this.tcw403Page.termsAndConditionsLink.waitForVisible());
        

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('TCW 403 Error Page is displayed with correct elements'); 
    }



}
