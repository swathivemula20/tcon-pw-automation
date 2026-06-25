import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { OutlookEmailPage } from "../pages/email/OutlookEmailPage";


@StepDefinitions
export class OutlookSteps{ 
    
    @Page("outlook-email-utility")
    private readonly outlookEmail!: OutlookEmailPage;

    public mfaCode: string = "";

    
    @CSBDDStepDef("I login to Outlook with username {string} and password {string}")
    async loginToOutlook(username: string, password: string) {
        await this.outlookEmail.navigate();
        await this.outlookEmail.loginToOutlook(username, password);
        CSReporter.info("Logged into Outlook successfully");
    }

    @CSBDDStepDef("I select the {string} inbox")
    async selectInbox(inboxName: string) {
        await this.outlookEmail.selectInbox(inboxName);
    }

    @CSBDDStepDef("I search for an email with subject {string} in Outlook")
    async searchEmailBySubject(subject: string) {
        await this.outlookEmail.searchEmailBySubject(subject);
    }

    @CSBDDStepDef("I get the MFA Code stored in the email body")
    async getMfaCode() {
        await this.outlookEmail.messageBody.waitForVisible();
        const messageBodyText = await this.outlookEmail.messageBody.innerText();
        this.mfaCode = messageBodyText.split(':')[1].slice(6).trim(); // Assuming the MFA code is the second part in the email body
        CSReporter.pass(`Extracted MFA code: ${this.mfaCode}`);
    }
}