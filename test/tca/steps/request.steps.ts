import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCARequestsPage } from "../pages/requests/TCARequests";
import { expect } from "playwright/test";

@StepDefinitions
export class RequestSteps{ 
    @Page("tca-request")
    requestPage!: TCARequestsPage;
      
    @CSBDDStepDef("I validate the Request Page is displayed with correct elements")
    async validateHomePageIsDisplayed(username: string, appAccess: string) {
        CSReporter.info('Validating the Home Page is displayed with correct universal elements');
        expect.soft(this.requestPage.searchButton.isVisible()).toBeTruthy();
        expect.soft(await this.requestPage.searchButton.innerText()).toContain("Search");
        
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Home Page is displayed with correct user specific elements');       
    }


}