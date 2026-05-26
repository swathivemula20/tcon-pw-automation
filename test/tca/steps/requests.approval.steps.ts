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



}




