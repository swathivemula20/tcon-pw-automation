import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCARequestsPage } from "../pages/requestsModule/TCARequests";
import { expect } from "playwright/test";
import { TCAModuleNavigation } from "../pages/TCA_ModuleNavigation";
import { TCARequestsApprovalPage } from "../pages/requestsModule/TCARequestsApproval";


@StepDefinitions
export class RequestsApprovalSteps{
    @Page("tca-request")
    private requestPage!: TCARequestsPage;

    @Page("tca-request-approval")
    private requestApprovalPage!: TCARequestsApprovalPage; 

    @Page('tca-module-navigation ')
    private readonly moduleNav!: TCAModuleNavigation;

    requestId: string = "";
    bpmId: string = "";
    companyName: string = "";
    businessKey: string = "";
    requestType: string = "";
    requestedDate: string = "";
    requestStatus: string = "";



    @CSBDDStepDef("I search for a request with the status of Needs Review")
    async selectSearchStatusNeedsReview() {
        CSReporter.info('Verifying a request with Needs Review status is displayed on the table');
        expect.soft(await this.requestApprovalPage.searchStatusDropdown.isVisible()).toBeTruthy();
        await this.requestApprovalPage.searchStatusDropdown.click();
        
        await this.requestApprovalPage.searchStatusOptions.waitForVisible();
        expect(await this.requestApprovalPage.searchStatusOptions.isVisible()).toBeTruthy();
        await this.requestApprovalPage.searchStatusOptions.click();
                
        CSReporter.info('Verifying rows containing Needs Review are displayed in the table');
        const table = await this.requestApprovalPage.getRequestTable();
        expect.soft(await table.getRowData('Request Status', 'Needs Review')).toBeTruthy();
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        const rowdata = await table.getRowData('Request Status', 'Needs Review');
        CSReporter.pass('Requests with Needs Review status are displayed on the table');        
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Needs Review is displayed on the table');
        //CSReporter.info('Row data: ' + rowdata[0]);
        //CSReporter.info('Row data: ' + rowdata[1]);
        //CSReporter.info('Row data: ' + rowdata[2]);
        //CSReporter.info('Row data: ' + rowdata[3]);
        //CSReporter.info('Row data: ' + rowdata[4]);
        //CSReporter.info('Row data: ' + rowdata[5]);
        //CSReporter.info('Row data: ' + rowdata[6]);
        //CSReporter.info('Row data: ' + rowdata[7]);
        this.requestId = rowdata[0];
        this.bpmId = rowdata[1];
        this.companyName = rowdata[2];
        this.businessKey = rowdata[3];
        this.requestType = rowdata[4];
        this.requestedDate = rowdata[5];
        this.requestStatus = rowdata[6];
        
        CSReporter.info(`requestID: ${this.requestId}`);
        CSReporter.info(`bpmID: ${this.bpmId}`);
        CSReporter.info(`companyName: ${this.companyName}`);
        CSReporter.info(`businessKey: ${this.businessKey}`);
        CSReporter.info(`requestType: ${this.requestType}`);
        CSReporter.info(`requestedDate: ${this.requestedDate}`);
        CSReporter.info(`requestStatus: ${this.requestStatus}`);

    }


    // Step definitions for TCA Requests Approval Page
     @CSBDDStepDef("I navigate to the TCA Requests Approval page")
    async openApprovalPage() {
        CSReporter.info('Navigating to TCA Requests Approval page');
        (await this.requestApprovalPage.openApprovalPage(this.requestId)).waitForPageReady;
        CSReporter.pass('Navigated to TCA Requests Approval page');
    }


    @CSBDDStepDef("I validate the request information displayed on the approval page is correct")
    async validateRequestInformationOnApprovalPage() {
        CSReporter.info('Validating the request information displayed on the approval page is correct');
        (await this.requestApprovalPage.openApprovalPage(this.requestId)).waitForPageReady;
        CSReporter.info('Checking Request Heading contains Request ID');
        expect.soft(await this.requestApprovalPage.approvalRequestHeading.innerText()).toContain(this.requestId);
        CSReporter.info('Checking Company Name matches the company name from the request table');
        expect.soft(await this.requestApprovalPage.approvalRequestCompanyName.isVisible()).toBeTruthy();
        expect.soft(await this.requestApprovalPage.approvalRequestCompanyName.innerText()).toContain(this.companyName);
        expect.soft(await this.requestApprovalPage.requestIDTitle.innerText()).toContain(this.requestId);
        expect.soft(await this.requestApprovalPage.approvalTcaRequestIDLabel.innerText()).toContain(this.requestedDate);
        expect.soft(await this.requestApprovalPage.approvalTcaRequestIDValue.innerText()).toContain(this.requestStatus);
        expect.soft(await this.requestApprovalPage.approvalBpmInstanceIDLabel.innerText()).toContain(this.requestType);
        expect.soft(await this.requestApprovalPage.approvalBpmInstanceIDValue.innerText()).toContain(this.bpmId);
        expect.soft(await this.requestApprovalPage.approvalBusinessKeyLabel.innerText()).toContain(this.businessKey);
        expect.soft(await this.requestApprovalPage.approvalBusinessKeyValue.innerText()).toContain(this.businessKey);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Users Page is displayed with correct user specific elements');       
    }



}




