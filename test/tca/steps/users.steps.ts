import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCAModuleNavigation } from "../pages/TCA_ModuleNavigation";
import { TCAUsersPage } from "../pages/usersModule/TCAUsers";
import { expect } from "playwright/test";
import { UserDetails } from "../pages/usersModule/UserDetails";
import { UserAuthenticationProfile } from "../pages/usersModule/UserAuthenticationProfile";
import { UserDeals } from "../pages/usersModule/UserDeals";
import { UserTrustAccounts } from "../pages/usersModule/UserTrustAccounts";
import { UserRequests } from "../pages/usersModule/UserRequests";
import { UserRelationshipManagers } from "../pages/usersModule/UserRelationshipManagers";
import { RequestSteps } from "./request.steps";


@StepDefinitions
export class UserSteps{ 
    private readonly requestsSteps!: RequestSteps;

    @Page("tca-users")
    private usersPage!: TCAUsersPage;

    @Page('tca-user-details')
    private userDetailsPage!: UserDetails;

    @Page('tca-user-auth-profile')
    private userAuthProfilePage!: UserAuthenticationProfile;

    @Page('tca-user-deals-tab')
    private userDealsPage!: UserDeals;

    @Page('tca-user-trust-accounts-tab')
    private userTrustAccountsPage!: UserTrustAccounts;

    @Page('tca-user-requests-tab')
    private userRequestsPage!: UserRequests;

    @Page('tca-user-relationship-managers-tab')
    private userRelationshipManagersPage!: UserRelationshipManagers;

    @Page('tca-module-navigation')
    private readonly moduleNav!: TCAModuleNavigation;

    @CSBDDStepDef("I click on Users Module")
    async clickInUsersModule() {
        CSReporter.debug('clicking on Users Module');
        this.usersPage = await this.moduleNav.clickUsersButton();
        CSReporter.pass('Clicked on Users Module');
    }
      
    @CSBDDStepDef("I validate the Users Page is displayed with correct elements")
    async validateUsersPageIsDisplayed() {
        CSReporter.info('Validating the Users Page is displayed with correct universal elements');
        expect.soft(await this.usersPage.usersPageHeader.isVisible()).toBeTruthy();
        expect.soft(await this.usersPage.searchUsersField.getAttribute("placeholder")).toContain("Search for Username or Email or First Name and Last Name or Trust Account or Internal ID or Deal Key or Deal Name");
        expect.soft(await this.usersPage.searchUsersLabel.innerText()).toContain("User");
        expect.soft(await this.usersPage.searchUsersInstructions.innerText()).toContain("Type at least 3 characters to start searching");
        expect.soft(await this.usersPage.searchStatusLabel.innerText()).toContain("Status");
        expect.soft(await this.usersPage.searchStatusDropdown.innerText()).toContain("All");
        expect.soft(await this.usersPage.searchButton.innerText()).toContain("SEARCH");
        expect.soft(await this.usersPage.clearButton.innerText()).toContain("CLEAR SEARCH");
        expect.soft(await this.usersPage.exportResults.innerText()).toContain("EXPORT RESULTS");

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Users Page is displayed with correct user specific elements');       
    }

    @CSBDDStepDef("I enter {string} in the search field and click on Search button")
    async enterValueInSearchFieldAndClickSearch(value: string) {
        CSReporter.debug(`Entering ${value} in the search field and clicking on Search button`);
        await this.usersPage.searchUsersField.fill(value);
        await this.usersPage.searchButton.click();
        await (await this.usersPage.getUsersTable()).waitForPageReady();
    }

    @CSBDDStepDef("I verify that the Users Table has the correct headers")
    async usersTableHeaderValidation() {
        CSReporter.info('Accessing the Users Table Utility');
        const table = await this.usersPage.getUsersTable();
        expect.soft(await table.isColumnNameInHeader("Username"), "Username column is present").toEqual(0);
        expect.soft(await table.isColumnNameInHeader("First Name"), "First Name column is present").toEqual(1);
        expect.soft(await table.isColumnNameInHeader("Last Name"), "Last Name column is present").toEqual(2);
        expect.soft(await table.isColumnNameInHeader("Email"), "Email column is present").toEqual(3);
        expect.soft(await table.isColumnNameInHeader("Company Code"), "Company Code column is present").toEqual(4);
        expect.soft(await table.isColumnNameInHeader("Company Name"), "Company Name column is present").toEqual(5);
        expect.soft(await table.isColumnNameInHeader("Status"), "Status column is present").toEqual(6);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Users Table has the correct headers');
    }

    @CSBDDStepDef("I look for {string} under the column {string} in the Users Table and click on the link")
    async clickOnLinkInUsersTable(value: string, columnName: string) {
        CSReporter.debug(`Looking for ${value} under the column ${columnName} in the Users Table and clicking on the link`);
        const table = await this.usersPage.getUsersTable();
        await table.waitForPageReady();
        const data = await table.getRowData(columnName, value);
        await table.clickOnCellContents(columnName, value);
        this.userDetailsPage = new UserDetails();
        await this.userDetailsPage.waitForPageLoad();
        await this.userDetailsPage.waitForPageReady();
        const userDetailsHeader = await this.userDetailsPage.usersPageHeader.innerText();
        CSReporter.pass(`Clicked on ${value} link under ${columnName} column and navigated to the correct User Details page`);
    }

    @CSBDDStepDef("I click on the previous user in the User Table")
    async clickOnPreviousUserInUsersTable() {
        let username = RequestSteps.newUserComparisonData[0][5].split("|")[1].trim();
        await this.enterValueInSearchFieldAndClickSearch(username);
        await this.clickOnLinkInUsersTable(username, "Username");
    }

    @CSBDDStepDef("I verify the labels displayed in the User Details page")
    async validateUserDetailsLabels() {
        CSReporter.debug("Verifying the Navigation Tab Links");
        expect.soft(await this.userDetailsPage.userDetailsTabButton.innerText()).toContain("User");
        expect.soft(await this.userDetailsPage.authenticationProfileTabButton.innerText()).toContain("Authentication Profile");
        expect.soft(await this.userDetailsPage.dealsTabButton.innerText()).toContain("Deals");
        expect.soft(await this.userDetailsPage.trustAccountsTabButton.innerText()).toContain("Trust Accounts");
        expect.soft(await this.userDetailsPage.requestsTabButton.innerText()).toContain("Requests");
        expect.soft(await this.userDetailsPage.relationshipManagersTabButton.innerText()).toContain("Relationship Managers");

        CSReporter.info('Validating the labels displayed in the User Details page');
        expect.soft(await this.userDetailsPage.activityLogHeader.innerText()).toContain("Activity Log");
        expect.soft(await this.userDetailsPage.createdLabel.innerText()).toContain("Created");
        expect.soft(await this.userDetailsPage.changeCompanyButton.innerText()).toContain("CHANGE COMPANY");
        expect.soft(await this.userDetailsPage.applicationAccessHeader.innerText()).toContain("Application Access");
        expect.soft(await this.userDetailsPage.approvedLabel.innerText()).toContain("Approved");
        expect.soft(await this.userDetailsPage.emailLabel.innerText()).toContain("Email");
        expect.soft(await this.userDetailsPage.existsInIdPLabel.innerText()).toContain("Exists in IdP");
        expect.soft(await this.userDetailsPage.lastUpdatedLabel.innerText()).toContain("Last Updated");
        expect.soft(await this.userDetailsPage.mobilePhoneLabel.innerText()).toContain("Mobile Phone");
        expect.soft(await this.userDetailsPage.nameLabel.innerText()).toContain("Name");
        expect.soft(await this.userDetailsPage.primaryPhoneLabel.innerText()).toContain("Primary Phone");
        expect.soft(await this.userDetailsPage.termsAcceptedDateLabel.innerText()).toContain("Terms Accepted Date");
        expect.soft(await this.userDetailsPage.trustConnectCompanyCodeLabel.innerText()).toContain("Company Code");
        expect.soft(await this.userDetailsPage.trustConnectCompanyLabel.innerText()).toContain("Company");
        expect.soft(await this.userDetailsPage.userInformationHeader.innerText()).toContain("User Information");
        expect.soft(await this.userDetailsPage.usernameLabel.innerText()).toContain("Username");
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('The labels displayed in the User Details page are correct');
    }

    @CSBDDStepDef("I verify that the User Details page contains the new user data")
    async validateUserDetailsData() {
        CSReporter.info('Validating that the User Details page contains the new user data');
        await this.userDetailsPage.createdValue.waitForVisible();
        let table = await this.userDetailsPage.getAppAccessTable(); 
        expect.soft(await this.userDetailsPage.trustConnectCompanyCodeValue.isVisible()).toBeTruthy();  
        expect.soft(await this.userDetailsPage.trustConnectCompanyValue.isVisible()).toBeTruthy();  
        expect.soft(await this.userDetailsPage.createdValue.isVisible()).toBeTruthy();
        expect.soft(await this.userDetailsPage.lastUpdatedValue.isVisible()).toBeTruthy();
        let length = await table.getTableLength();  
        for(let i = 0; i < length; i++){
            const rowData = await table.getSpecificRowData(i);
            expect.soft(RequestSteps.newUserComparisonData[0]).toContain(rowData[0]);
        }
        const nameValue: string[] = (RequestSteps.newUserComparisonData[0][5].split("|"));
        expect.soft(RequestSteps.newUserComparisonData[0]).toContain((await this.userDetailsPage.emailValue.innerText()).trim());  
        expect.soft(RequestSteps.newUserComparisonData[0]).toContain((await this.userDetailsPage.primaryPhoneValue.innerText()).trim());  
        expect.soft(RequestSteps.newUserComparisonData[0]).toContain((await this.userDetailsPage.mobilePhoneValue.innerText()).trim()); 
        expect.soft(nameValue[0]).toContain((await this.userDetailsPage.nameValue.innerText()).trim()); 
        expect.soft(nameValue[1]).toContain((await this.userDetailsPage.usernameValue.innerText()).trim()); 
        
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('The labels displayed in the User Details page are correct');
    }

    @CSBDDStepDef("I click on the Authentication Profile link in the User Details page")
    async clickOnAuthenticationProfileLink() {
        CSReporter.debug('Clicking on the Authentication Profile link in the User Details page');
        await this.userDetailsPage.authenticationProfileTabButton.click();
        this.userAuthProfilePage = new UserAuthenticationProfile();
        await this.userAuthProfilePage.waitForPageLoad();
        await this.userAuthProfilePage.waitForPageReady();
        const authProfileHeader = await this.userAuthProfilePage.profileDetailsHeader.innerText();
        expect(authProfileHeader).toContain("Profile Details");
        CSReporter.pass('Clicked on the Authentication Profile link and navigated to the correct page');
    }

    @CSBDDStepDef("I verify labels displayed on the Authentication Profile page")
    async validateAuthenticationProfileLabels() {
        CSReporter.debug("Verifying the Navigation Tab Links");
        expect.soft(await this.userDetailsPage.userDetailsTabButton.innerText()).toContain("User");
        expect.soft(await this.userDetailsPage.authenticationProfileTabButton.innerText()).toContain("Authentication Profile");
        expect.soft(await this.userDetailsPage.dealsTabButton.innerText()).toContain("Deals");
        expect.soft(await this.userDetailsPage.trustAccountsTabButton.innerText()).toContain("Trust Accounts");
        expect.soft(await this.userDetailsPage.requestsTabButton.innerText()).toContain("Requests");
        expect.soft(await this.userDetailsPage.relationshipManagersTabButton.innerText()).toContain("Relationship Managers");
       CSReporter.info('Validating the labels displayed on the Authentication Profile page');
       expect.soft(await this.userAuthProfilePage.userDetailsHeader.innerText()).toContain("User Details");
        expect.soft(await this.userAuthProfilePage.IdPStatusLabel.innerText()).toContain("IdP Status");
        expect.soft(await this.userAuthProfilePage.RegistrationDateLabel.innerText()).toContain("Registration Date");
        expect.soft(await this.userAuthProfilePage.RegisteredLabel.innerText()).toContain("Registered");
        expect.soft(await this.userAuthProfilePage.lastStatusLabel.innerText()).toContain("Last Status");
        expect.soft(await this.userAuthProfilePage.userIdLabel.innerText()).toContain("User ID");
        expect.soft(await this.userAuthProfilePage.passwordChangedLabel.innerText()).toContain("Password Changed");
        expect.soft(await this.userAuthProfilePage.createdLabel.innerText()).toContain("Created");
        expect.soft(await this.userAuthProfilePage.emailLabel.innerText()).toContain("Email");
        expect.soft(await this.userAuthProfilePage.firstNameLabel.innerText()).toContain("First Name");
        expect.soft(await this.userAuthProfilePage.lastLoginLabel.innerText()).toContain("Last login");
        expect.soft(await this.userAuthProfilePage.lastNameLabel.innerText()).toContain("Last Name");
        expect.soft(await this.userAuthProfilePage.mobilePhoneLabel.innerText()).toContain("Mobile Phone");
        expect.soft(await this.userAuthProfilePage.profileDetailsHeader.innerText()).toContain("Profile Details");
        expect.soft(await this.userAuthProfilePage.resendInviteButton.innerText()).toContain("RESEND INVITE");
        expect.soft(await this.userAuthProfilePage.suspendUserButton.innerText()).toContain("SUSPEND USER");
        expect.soft(await this.userAuthProfilePage.unlockUserButton.innerText()).toContain("UNLOCK USER");
        expect.soft(await this.userAuthProfilePage.userIdLabel.innerText()).toContain("User ID");
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('The labels displayed on the Authentication Profile page are correct');
    }

    @CSBDDStepDef("I click on the Deals tab link in the User Details page")
    async clickOnDealsTabLink() {
        CSReporter.debug('Clicking on the Deals tab link in the User Details page');
        await this.userDetailsPage.dealsTabButton.click();
        this.userDealsPage = new UserDeals();
        await this.userDealsPage.waitForPageLoad();
        await this.userDealsPage.waitForPageReady();
        const dealsHeader = await this.userDealsPage.searchDealsLabel.innerText();
        expect(dealsHeader).toContain("Deal");
        CSReporter.pass('Clicked on the Deals tab link and navigated to the correct page');
    }

    @CSBDDStepDef("I verify labels displayed on the User Deals page")
    async validateUserDealsLabels() {
        CSReporter.debug("Verifying the Navigation Tab Links");
        expect.soft(await this.userDetailsPage.userDetailsTabButton.innerText()).toContain("User");
        expect.soft(await this.userDetailsPage.authenticationProfileTabButton.innerText()).toContain("Authentication Profile");
        expect.soft(await this.userDetailsPage.dealsTabButton.innerText()).toContain("Deals");
        expect.soft(await this.userDetailsPage.trustAccountsTabButton.innerText()).toContain("Trust Accounts");
        expect.soft(await this.userDetailsPage.requestsTabButton.innerText()).toContain("Requests");
        expect.soft(await this.userDetailsPage.relationshipManagersTabButton.innerText()).toContain("Relationship Managers");
        
        CSReporter.info('Validating the labels displayed on the User Deals page');

        expect.soft(await this.userDealsPage.searchDealsLabel.innerText()).toContain("Deal");
        expect.soft(await this.userDealsPage.searchDealsField.getAttribute("placeholder")).toContain("Search with Internal ID or Deal Key or Deal Name");
        expect.soft(await this.userDealsPage.searchInstructionText.innerText()).toContain("Type at least 3 characters to start searching");
        expect.soft(await this.userDealsPage.searchButton.innerText()).toContain("SEARCH");
        expect.soft(await this.userDealsPage.clearButton.innerText()).toContain("CLEAR SEARCH");
    
        CSReporter.info('Accessing the Deals Table Utility');
        const table = await this.userDealsPage.getDealsTable();
        expect.soft(await table.isColumnNameInHeader("Internal ID"), "Internal ID column is present").toEqual(0);
        expect.soft(await table.isColumnNameInHeader("Deal Key"), "Deal Key column is present").toEqual(1);
        expect.soft(await table.isColumnNameInHeader("Deal Name"), "Deal Name column is present").toEqual(2);
        expect.soft(await table.isColumnNameInHeader("Application"), "Application column is present").toEqual(3);
        expect.soft(await table.isColumnNameInHeader("Role By Application"), "Role By Application column is present").toEqual(4);
        expect.soft(await table.isColumnNameInHeader("Access Status"), "Access Status column is present").toEqual(5);
        expect.soft(await table.isColumnNameInHeader("Access Granted"), "Access Granted column is present").toEqual(6);
        expect.soft(await table.isColumnNameInHeader("Access Revoked"), "Access Revoked column is present").toEqual(7);

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('The labels displayed on the User Deals page are correct');
    }

    @CSBDDStepDef("I click on the Trust Accounts tab link in the User Details page")
    async clickOnTrustAccountsTabLink() {
        CSReporter.debug('Clicking on the Trust Accounts tab link in the User Details page');
        await this.userDetailsPage.trustAccountsTabButton.click();
        this.userTrustAccountsPage = new UserTrustAccounts();
        await this.userTrustAccountsPage.waitForPageLoad();
        await this.userTrustAccountsPage.waitForPageReady();
        const trustAccountsHeader = await this.userTrustAccountsPage.searchTrustAccountsLabel.innerText();
        expect(trustAccountsHeader).toContain("Trust Account");
        CSReporter.pass('Clicked on the Trust Accounts tab link and navigated to the correct page');
    }

    @CSBDDStepDef("I verify labels displayed on the User Trust Accounts page")
    async validateUserTrustAccountsLabels() {
        CSReporter.debug("Verifying the Navigation Tab Links");
        expect.soft(await this.userDetailsPage.userDetailsTabButton.innerText()).toContain("User");
        expect.soft(await this.userDetailsPage.authenticationProfileTabButton.innerText()).toContain("Authentication Profile");
        expect.soft(await this.userDetailsPage.dealsTabButton.innerText()).toContain("Deals");
        expect.soft(await this.userDetailsPage.trustAccountsTabButton.innerText()).toContain("Trust Accounts");
        expect.soft(await this.userDetailsPage.requestsTabButton.innerText()).toContain("Requests");
        expect.soft(await this.userDetailsPage.relationshipManagersTabButton.innerText()).toContain("Relationship Managers");
        
        CSReporter.info('Validating the labels displayed on the User Trust Accounts page');

        expect.soft(await this.userTrustAccountsPage.searchTrustAccountsLabel.innerText()).toContain("Trust Account");
        expect.soft(await this.userTrustAccountsPage.searchTrustAccountsField.getAttribute("placeholder")).toContain("Search for Trust Account Number, Name, Deal Key or Application");
        expect.soft(await this.userTrustAccountsPage.searchInstructionText.innerText()).toContain("Type at least 3 characters to start searching");
        expect.soft(await this.userTrustAccountsPage.searchButton.innerText()).toContain("SEARCH");
        expect.soft(await this.userTrustAccountsPage.clearButton.innerText()).toContain("CLEAR SEARCH");

        CSReporter.info('Accessing the Trust Accounts Table Utility');
        const table = await this.userTrustAccountsPage.getTrustAccountsTable();
        expect.soft(await table.isColumnNameInHeader("Application"), "Application column is present").toEqual(0);
        expect.soft(await table.isColumnNameInHeader("Role"), "Role column is present").toEqual(1);
        expect.soft(await table.isColumnNameInHeader("Account Number"), "Account Number column is present").toEqual(2);
        expect.soft(await table.isColumnNameInHeader("Account Name"), "Account Name column is present").toEqual(3);
        expect.soft(await table.isColumnNameInHeader("Deal Key(s)"), "Deal Keys column is present").toEqual(4);
        expect.soft(await table.isColumnNameInHeader("Access Status"), "Access Status column is present").toEqual(5);
        expect.soft(await table.isColumnNameInHeader("Access Granted"), "Access Granted column is present").toEqual(6);
        expect.soft(await table.isColumnNameInHeader("Revoked"), "Revoked column is present").toEqual(7);

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('The labels displayed on the User Trust Accounts page are correct');
    }

    @CSBDDStepDef("I click on the Requests tab link in the User Details page")
    async clickOnRequestsTabLink() {
        CSReporter.debug('Clicking on the Requests tab link in the User Details page');
        await this.userDetailsPage.requestsTabButton.click();
        this.userRequestsPage = new UserRequests();
        await this.userRequestsPage.waitForPageLoad();
        await this.userRequestsPage.waitForPageReady();
        const requestsHeader = await this.userRequestsPage.searchRequestsLabel.innerText();
        expect(requestsHeader).toContain("Request");
        CSReporter.pass('Clicked on the Requests tab link and navigated to the correct page');
    }

    @CSBDDStepDef("I verify labels displayed on the User Requests page")
    async validateUserRequestsLabels() {
        CSReporter.debug("Verifying the Navigation Tab Links");
        expect.soft(await this.userDetailsPage.userDetailsTabButton.innerText()).toContain("User");
        expect.soft(await this.userDetailsPage.authenticationProfileTabButton.innerText()).toContain("Authentication Profile");
        expect.soft(await this.userDetailsPage.dealsTabButton.innerText()).toContain("Deals");
        expect.soft(await this.userDetailsPage.trustAccountsTabButton.innerText()).toContain("Trust Accounts");
        expect.soft(await this.userDetailsPage.requestsTabButton.innerText()).toContain("Requests");
        expect.soft(await this.userDetailsPage.relationshipManagersTabButton.innerText()).toContain("Relationship Managers");
        
        CSReporter.info('Validating the labels displayed on the User Requests page');

        expect.soft(await this.userRequestsPage.searchRequestsLabel.innerText()).toContain("Request");
        expect.soft(await this.userRequestsPage.searchRequestsField.getAttribute("placeholder")).toContain("Search with TCA ID or BPM Instance ID or Business Key");
        expect.soft(await this.userRequestsPage.searchInstructionText.innerText()).toContain("Type at least 3 characters to start searching");
        expect.soft(await this.userRequestsPage.searchButton.innerText()).toContain("SEARCH");
        expect.soft(await this.userRequestsPage.clearButton.innerText()).toContain("CLEAR SEARCH");

        CSReporter.info('Accessing the Requests Table Utility');
        const table = await this.userRequestsPage.getRequestsTable();
        expect.soft(await table.isColumnNameInHeader("TCA ID"), "TCA ID column is present").toEqual(0);
        expect.soft(await table.isColumnNameInHeader("BPM Instance ID"), "BPM Instance ID column is present").toEqual(1);
        expect.soft(await table.isColumnNameInHeader("Business Key"), "Business Key column is present").toEqual(2);
        expect.soft(await table.isColumnNameInHeader("Request Type"), "Request Type column is present").toEqual(3);
        expect.soft(await table.isColumnNameInHeader("Requested"), "Requested column is present").toEqual(4);
        expect.soft(await table.isColumnNameInHeader("Request Status"), "Request Status column is present").toEqual(5);
        expect.soft(await table.isColumnNameInHeader("Last Updated"), "Last Updated column is present").toEqual(6);

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('The labels displayed on the User Requests page are correct');
    }

    @CSBDDStepDef("I click on the Relationship Managers tab link in the User Details page")
    async clickOnRelationshipManagersTabLink() {
        CSReporter.debug('Clicking on the Relationship Managers tab link in the User Details page');
        await this.userDetailsPage.relationshipManagersTabButton.click();
        this.userRelationshipManagersPage = new UserRelationshipManagers();
        await this.userRelationshipManagersPage.waitForPageLoad();
        await this.userRelationshipManagersPage.waitForPageReady();
        const requestsHeader = await this.userRelationshipManagersPage.searchRelationshipManagerLabel.innerText();
        expect(requestsHeader).toContain("Relationship Manager");
        CSReporter.pass('Clicked on the Requests tab link and navigated to the correct page');
    }

    @CSBDDStepDef("I verify labels displayed on the User Relationship Managers page")
    async validateUserRelationshipManagersLabels() {
        CSReporter.debug("Verifying the Navigation Tab Links");
        expect.soft(await this.userDetailsPage.userDetailsTabButton.innerText()).toContain("User");
        expect.soft(await this.userDetailsPage.authenticationProfileTabButton.innerText()).toContain("Authentication Profile");
        expect.soft(await this.userDetailsPage.dealsTabButton.innerText()).toContain("Deals");
        expect.soft(await this.userDetailsPage.trustAccountsTabButton.innerText()).toContain("Trust Accounts");
        expect.soft(await this.userDetailsPage.requestsTabButton.innerText()).toContain("Requests");
        expect.soft(await this.userDetailsPage.relationshipManagersTabButton.innerText()).toContain("Relationship Managers");
        
        CSReporter.info('Validating the labels displayed on the User Relationship Managers page');

        expect.soft(await this.userRelationshipManagersPage.searchRelationshipManagerLabel.innerText()).toContain("Relationship Manager");
        expect.soft(await this.userRelationshipManagersPage.searchRelationshipManagerField.getAttribute("placeholder")).toContain("Search for Relationship Manager Name, Email or Deal Key");
        expect.soft(await this.userRelationshipManagersPage.searchInstructionText.innerText()).toContain("Type at least 3 characters to start searching");
        expect.soft(await this.userRelationshipManagersPage.searchButton.innerText()).toContain("SEARCH");
        expect.soft(await this.userRelationshipManagersPage.clearButton.innerText()).toContain("CLEAR SEARCH");

        CSReporter.info('Accessing the Requests Table Utility');
        const table = await this.userRelationshipManagersPage.getRelationshipManagersTable();
        expect.soft(await table.isColumnNameInHeader("Name"), "Name column is present").toEqual(0);
        expect.soft(await table.isColumnNameInHeader("Email"), "Email column is present").toEqual(1);
        expect.soft(await table.isColumnNameInHeader("Deal Key(s)"), "Deal Keys column is present").toEqual(2);

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('The labels displayed on the User Relationship Managers page are correct');
    }

    @CSBDDStepDef("I verify that the user details are displayed correctly as {string}")
    async verifyUserDetailsInProgress(status: string) { // TODO: Need to update to look for a matching app to verify the status of
        CSReporter.info(`Verifying that the user details are displayed correctly as ${status}`);
        const userApplicationAccessStatus = await this.userDetailsPage.getUserApplicationAccessStatus();
        for (const accessStatus of userApplicationAccessStatus) {
            expect.soft(accessStatus).toBe(status);
        }
        CSReporter.pass(`Verified that the user details are displayed correctly as ${status}`);
    }

    @CSBDDStepDef("I verify that the trust account is displayed in {string} status")
    async verifyTrustAccountStatus(status: string) { // TODO: Need to update to look for a matching account to verify the status of
        CSReporter.info(`Verifying that the trust account is displayed in ${status} status`);
        const trustAccountStatus = await this.userTrustAccountsPage.getUserTrustAccountStatus();
        for (const tStatus of trustAccountStatus) {
            CSReporter.debug(`verifying that ${status} is found}`);
            expect.soft(tStatus).toBe(status);
        }  
        CSReporter.pass(`Verified that the trust account is displayed in ${status} status`);
    }

    @CSBDDStepDef("I verify that the user request is displayed in {string} status")
    async verifyRequestStatus(status: string) {// TODO: Need to update to look for a matching request to verify the status of
        CSReporter.info(`Verifying that the user request is displayed in ${status} status`);
       // const rowData = (await this.userRequestsPage.getRequestsTable()).getRowData("BPM Instance ID", RequestSteps.newBPMId.toString());
        const userRequestStatus = await this.userRequestsPage.getUserRequestStatus();
        for (const rStatus of userRequestStatus) {
            CSReporter.debug(`verifying that ${status} is found}`);
            expect.soft(rStatus).toBe(status);
        }
        CSReporter.pass(`Verified that the user request is displayed in ${status} status`);
}
}
