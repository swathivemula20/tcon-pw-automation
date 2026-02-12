import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCARequestsPage } from "../pages/requests/TCARequests";
import { expect } from "playwright/test";
import { TCAModuleNavigation } from "../pages/TCA_AdminModule";

@StepDefinitions
export class RequestSteps{ 
    @Page("tca-request")
    requestPage!: TCARequestsPage;
    
    admin!: TCAModuleNavigation;
      
    @CSBDDStepDef("I validate the Request Page is displayed with correct elements")
    async validateRequestsPageIsDisplayed() {
        CSReporter.info('Validating the Requests Page is displayed with correct universal elements');
        expect.soft(this.requestPage.requestPageHeader.isVisible()).toBeTruthy();
        expect.soft(await this.requestPage.searchRequestsField.getAttribute("placeholder")).toContain("Search with TCA ID or BPM Instance ID or Business Key or Company Name");
        expect.soft(await this.requestPage.searchRequestsLabel.innerText()).toContain("Request");
        expect.soft(await this.requestPage.searchRequestsInstructions.innerText()).toContain("Type at least 3 characters to start searching");
        expect.soft(await this.requestPage.searchStatusLabel.innerText()).toContain("Status");
        expect.soft(await this.requestPage.searchStatusDropdown.innerText()).toContain("All");
        expect.soft(await this.requestPage.searchButton.innerText()).toContain("SEARCH");
        expect.soft(await this.requestPage.clearButton.innerText()).toContain("CLEAR SEARCH");
        expect.soft(await this.requestPage.newRequestButton.innerText()).toContain("NEW REQUEST");
        expect.soft(await this.requestPage.sendToIDPButton.innerText()).toContain("NEEDS TO BE SENT TO IDP");

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Requests Page is displayed with correct user specific elements');       
    }
}