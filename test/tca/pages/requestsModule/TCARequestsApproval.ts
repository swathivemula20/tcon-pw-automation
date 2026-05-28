import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSTableUtility } from '../utilities/CTSTableUtility';


@CSPage('tca-request-approval')
export class TCARequestsApprovalPage extends CSBasePage {

    @CSGetElement({ 
        css: '.request-heading .name-text',
        description: 'Request ID Title',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalRequestIDTitle!: CSWebElement;

    @CSGetElement({ 
        css: 'div[class="companyFullName-header pb-2rem"]>>nth=0',
        description: 'Request Company Name',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalRequestCompanyName!: CSWebElement;

    
    @CSGetElement({ 
        css: 'div[class="companyFullName-header rev-row"]>>nth=0',
        description: 'Request Information Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalRequestInformationLabel!: CSWebElement;


   @CSGetElement({
        css: "companyFullName-header rev-row",
        description: 'Request Information Accordion',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalRequestInformationAccordian!: CSWebElement;

    @CSGetElement({
        css: ".request-info-div .ctsjv-row:nth-of-type(2) .rev-label",
        description: 'TCA Request ID Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalRequestIDLabel!: CSWebElement;

    @CSGetElement({
        css: ".request-info-div .ctsjv-row:nth-of-type(2) .rev-value",
        description: 'TCA Request ID Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalTcaRequestIDValue!: CSWebElement;

    @CSGetElement({
        css: ".request-info-div .ctsjv-row:nth-of-type(3) .rev-label",
        description: 'Approval BPM Instance ID Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalBpmInstanceIDLabel!: CSWebElement;

    @CSGetElement({
        css: ".request-info-div .ctsjv-row:nth-of-type(3) .rev-value",
        description: 'Approval BPM Instance ID Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalBpmInstanceIDValue!: CSWebElement;

    @CSGetElement({
        //css: ".request-info-div .ctsjv-row:last-of-type .rev-label",
        css: ".request-info-div .ctsjv-row:nth-of-type(4) .rev-label",
        description: 'Approval Business Key Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalBusinessKeyLabel!: CSWebElement;

    @CSGetElement({
        //css: ".request-info-div .ctsjv-row:last-of-type .rev-value",
        css: ".request-info-div .ctsjv-row:nth-of-type(4) .rev-value",
        description: 'Approval Business Key Value',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalBusinessKeyValue!: CSWebElement;


    @CSGetElement({ 
        css: 'div[class="companyFullName-header rev-row"]>>nth=1',
        description: 'Activity Log Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalActivityLogLabel!: CSWebElement;

    @CSGetElement({
        css: ".activity-log-div .ctsjv-row:nth-of-type(2) .rev-label",
        description: 'TCA Activity Log Created Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalCreatedLabel!: CSWebElement;

    @CSGetElement({
        css: ".activity-log-div .ctsjv-row:nth-of-type(3) .rev-label",
        description: 'TCA Activity Log Submitted Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalSubmittedLabel!: CSWebElement;



    @CSGetElement({
        xpath: '//span[contains(text(), "BACK")]',
        description: 'Approval Back Button',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalBackButton!: CSWebElement;
  
    @CSGetElement({
        xpath: '//span[contains(text(), "UPDATE STATUS")]',
        //css: ".request-button-div .ctsjv-button__label",
        description: 'Approval Update Status Button',
        waitForVisible: true,
        timeout: Number(process.env.EXPECTED_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly approvalUpdateStatusButton!: CSWebElement;



    public async waitForPageReady(){
        await this.page.waitForLoadState('domcontentloaded', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
    }


    //private readonly tableUtility: CTSTableUtility = new CTSTableUtility();      

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Requests Approval Page elements initialized');  
    }





} 