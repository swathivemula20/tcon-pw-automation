import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSTableUtility } from '../utilities/CTSTableUtility';
import { TCARequestsPage } from './TCARequests';
import { TCARequestInformation } from './TCARequestInformation';



@CSPage('tca-request-approval')
export class TCARequestsApprovalPage extends CSBasePage {

    @CSGetElement({ 
        css: '.request-heading .name-text',
        description: 'Request ID Title',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestIDTitle!: CSWebElement;

    @CSGetElement({ 
        css: '.request-heading .companyFullName-header',
        description: 'Request Company Name',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestCompanyName!: CSWebElement;

    @CSGetElement({ 
        css: '.request-card .companyFullName-header',
        description: 'Request Information Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly requestInformationLabel!: CSWebElement;

    @CSGetElement({
        css:".ctsjv-select button[name='requestStatusCode']",
        description: 'Search Status Dropdown',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchStatusDropdown!: CSWebElement;

   @CSGetElement({
        xpath:'//span[contains(text(),"Needs Review")]',
        description: 'searchStatusOptions',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly searchStatusOptions!: CSWebElement;


@CSGetElement({
        css: ".request-heading .name-text",
        description: 'Approval Request Heading',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalRequestHeading!: CSWebElement;

@CSGetElement({
        //css: ".main-body .companyFullName-header",
        xpath: '//div[@class="companyFullName-header pb-2rem"]',
        description: 'Approval Request Company Name',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalRequestCompanyName!: CSWebElement;




   @CSGetElement({
        css: "companyFullName-header rev-row",
        description: 'Request Information Accordion',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalRequestInformationAccordian!: CSWebElement;

    @CSGetElement({
        css: "ctsjv-row rev-row:nth-of-type(0) .rev-row:nth-of-type(0) .rev-label",
        //css: ".ctsjv-row .rev-row:first-of-type .rev-label",
        description: 'TCA Request ID Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalTcaRequestIDLabel!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-row rev-row:nth-of-type(0) .rev-row:nth-of-type(0) .rev-value",

        description: 'TCA Request ID Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalTcaRequestIDValue!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-row rev-row:nth-of-type(2) .rev-row:nth-of-type(2) .rev-label",
        description: 'Approval BPM Instance ID Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalBpmInstanceIDLabel!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-row rev-row:nth-of-type(2) .rev-row:nth-of-type(2) .rev-value",
        description: 'Approval BPM Instance ID Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalBpmInstanceIDValue!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-row rev-row:nth-of-type(3) .rev-row:last-of-type .rev-label",
        description: 'Approval Business Key Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalBusinessKeyLabel!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-row rev-row:nth-of-type(3) .rev-row:last-of-type .rev-value",
        description: 'Approval Business Key Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalBusinessKeyValue!: CSWebElement;



    public async waitForPageReady(){
        await this.page.waitForLoadState('domcontentloaded', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        await this.tableUtility.waitForPageReady();
    }


    private readonly tableUtility: CTSTableUtility = new CTSTableUtility();      

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Requests Approval Page elements initialized');  
    }




    /**
     * Checks that the Requests Table is ready for interaction and returns the table utility object to interact with it
     * @returns A CTSTableUtility object to interact with
     */
    public async getRequestTable(): Promise<CTSTableUtility> {
        await this.tableUtility.waitForPageReady();
        return this.tableUtility;
    }


     /***
     * Appends the Request ID to the Request URL and navigates to the TCA Requests Approval Page in the same tab
     * @param requestID - The Request ID to enter
     */
 
    public async openApprovalPage(requestID: string){ 
            CSReporter.info('Begin Page.goto to Approval page');
            const reqUrl = 'https://trustconnectadmin-sit.k8sapp.americas.cshare.net/request/'+requestID;
            CSReporter.info('Navigating to URL: ' + reqUrl);
            await this.page.goto(reqUrl),{
            timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000),
            waitUntil: 'domcontentloaded'
        };
        CSReporter.info('End Page.goto to Approval page')

        const newPage = new TCARequestsApprovalPage();
        await newPage.waitForPageLoad();
        CSReporter.pass('Navigated to Approval Page');
        return newPage;
    }




} 