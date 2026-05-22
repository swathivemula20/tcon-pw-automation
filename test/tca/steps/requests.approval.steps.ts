import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCARequestsPage } from "../pages/requestsModule/TCARequests";
import { expect } from "playwright/test";
import { TCAModuleNavigation } from "../pages/TCA_ModuleNavigation";
import { TCARequestsApprovalPage } from "../pages/requestsModule/TCARequestsApproval";
import { CTSDropDownUtility } from "../pages/utilities/CTS_DropDownUtility";
import { TCARequestSummary } from "../pages/requestsModule/TCARequestSummary";


@StepDefinitions
export class RequestsApprovalSteps{
    @Page("tca-request")
    private requestPage!: TCARequestsPage;

    @Page("tca-request-approval")
    private requestApprovalPage!: TCARequestsApprovalPage; 

    @Page('tca-module-navigation ')
    private readonly moduleNav!: TCAModuleNavigation;

    @Page('tca-dropdown-utility')
    private readonly dropdownUtility!: CTSDropDownUtility;

    @Page('tca-request-summary')
    private requestSummaryPage!: TCARequestSummary;

    requestId: string = "";
    bpmId: string = "";
    companyName: string = "";
    businessKey: string = "";
    requestType: string = "";
    requestedDate: string = "";
    requestStatus: string = "";

    
   @CSBDDStepDef("I validate the request information displayed on the approval page is correct")
    async verifyNewCompanyLabelValidation(){
        CSReporter.debug(`Started verifying that the company data lines up...`);
        CSReporter.info('**** Checking RequestIDTitle');
        expect.soft(await this.requestApprovalPage.approvalRequestIDTitle.innerText()).toContain("Request");
        CSReporter.info('**** Checking approvalRequestCompanyName');
        expect.soft(await this.requestApprovalPage.approvalRequestCompanyName.isVisible()).toBeTruthy();

        CSReporter.info('**** Checking approvalRequestInformationLabel');
        expect.soft(await this.requestApprovalPage.approvalRequestInformationLabel.innerText()).toContain("Request Information");
        CSReporter.info('**** Checking approvalRequestIDLabel');
        expect.soft(await this.requestApprovalPage.approvalRequestIDLabel.innerText()).toContain("TCA Request ID");
        CSReporter.info('**** Checking approvalTcaRequestIDValue');
        expect.soft(await this.requestApprovalPage.approvalTcaRequestIDValue.isVisible()).toBeTruthy();
        CSReporter.info('**** Checking approvalBpmInstanceIDLabel');
        expect.soft(await this.requestApprovalPage.approvalBpmInstanceIDLabel.innerText()).toContain("BPM Instance ID");
        CSReporter.info('**** Checking approvalBpmInstanceIDValue');
        expect.soft(await this.requestApprovalPage.approvalBpmInstanceIDValue.isVisible()).toBeTruthy();
        CSReporter.info('**** Checking approvalBusinessKeyLabel');
        expect.soft(await this.requestApprovalPage.approvalBusinessKeyLabel.innerText()).toContain("Business Key");
        CSReporter.info('**** Checking approvalBusinessKeyValue');
        expect.soft(await this.requestApprovalPage.approvalBusinessKeyValue.isVisible()).toBeTruthy();

        CSReporter.info('**** Checking approvalActivityLogLabel');
        expect.soft(await this.requestApprovalPage.approvalActivityLogLabel.innerText()).toContain("Activity Log");
       
        CSReporter.info('**** Checking approvalBackButton');
        expect.soft(this.requestApprovalPage.approvalBackButton.isVisible()).toBeTruthy();
        CSReporter.info('**** Checking approvalUpdateStatusButton');
        expect.soft(this.requestApprovalPage.approvalUpdateStatusButton.isVisible()).toBeTruthy();  
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
    }

}




