import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCARequestsPage } from "../pages/requestsModule/TCARequests";
import { expect } from "playwright/test";
import { TCAModuleNavigation } from "../pages/TCA_ModuleNavigation";

@StepDefinitions
export class RequestSteps{ 
    @Page("tca-request")
    private requestPage!: TCARequestsPage;
    
    @Page('tca-module-navigation')
    private readonly moduleNav!: TCAModuleNavigation;

    @CSBDDStepDef("I click on Requests Module")
    async clickInRequestsModule() {
        CSReporter.info('clicking on Requests Module');
        this.requestPage = await this.moduleNav.clickRequestsButton();
        CSReporter.pass('Clicked on Requests Module');
    }
      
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

    @CSBDDStepDef("I verify that the Requests Table has the correct headers")
    async requestTableHeaderValidation() {
        CSReporter.info('Accessing the Requests Table Utility');
        const table = await this.requestPage.getRequestTable();
        expect.soft(await table.isColumnNameInHeader("TCA ID"), "TCI ID column is present").toEqual(0);
        expect.soft(await table.isColumnNameInHeader("BPM Instance ID"), "BPM Instance ID column is present").toEqual(1);
        expect.soft(await table.isColumnNameInHeader("Company Name"), "Company Name column is present").toEqual(2);
        expect.soft(await table.isColumnNameInHeader("Business Key"), "Business Key column is present").toEqual(3);
        expect.soft(await table.isColumnNameInHeader("Request Type"), "Request Type column is present").toEqual(4);
        expect.soft(await table.isColumnNameInHeader("Requested"), "Requested column is present").toEqual(5);
        expect.soft(await table.isColumnNameInHeader("Request Status"), "Request Status column is present").toEqual(6);
        expect.soft(await table.isColumnNameInHeader("Last Updated"), "Last Updated column is present").toEqual(7);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Requests Table has the correct headers');
    }
}